package com.placementprep.controller;

import com.placementprep.service.MetricsService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class DashboardController {

    private final MetricsService metricsService;

    public DashboardController(MetricsService metricsService) {
        this.metricsService = metricsService;
    }

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {
        return metricsService.getSummary();
    }

    @GetMapping("/statistics")
    public Map<String, Object> getStatistics() {
        return metricsService.getSummary();
    }

    @PatchMapping("/dashboard/counters")
    public ResponseEntity<?> updateCounter(@RequestBody Map<String, Object> payload) {
        Object typeObj = payload.get("type");
        Object deltaObj = payload.get("delta");
        if (typeObj == null || deltaObj == null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Both 'type' and 'delta' are required"));
        }
        try {
            int delta = Integer.parseInt(deltaObj.toString());
            return ResponseEntity.ok(metricsService.adjustCounter(typeObj.toString(), delta));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
        }
    }

    @PostMapping("/dashboard/streak")
    public ResponseEntity<Map<String, Object>> markStreak() {
        MetricsService.StreakResult result = metricsService.markTodayPractice();
        if (result.alreadyMarked()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(result.summary());
        }
        return ResponseEntity.ok(result.summary());
    }
}
