package com.placementprep.service;

import com.placementprep.entity.PrepMetrics;
import com.placementprep.repository.CompanyRepository;
import com.placementprep.repository.LeetCodeProblemRepository;
import com.placementprep.repository.PrepMetricsRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Map;

@Service
public class MetricsService {

    private static final long DEFAULT_METRICS_ID = 1L;
    private static final int TOTAL_PROGRESS_TARGET = 100;

    private final PrepMetricsRepository metricsRepository;
    private final CompanyRepository companyRepository;
    private final LeetCodeProblemRepository leetCodeProblemRepository;

    public MetricsService(
            PrepMetricsRepository metricsRepository,
            CompanyRepository companyRepository,
            LeetCodeProblemRepository leetCodeProblemRepository) {
        this.metricsRepository = metricsRepository;
        this.companyRepository = companyRepository;
        this.leetCodeProblemRepository = leetCodeProblemRepository;
    }

    public PrepMetrics getOrCreateMetrics() {
        return metricsRepository.findById(DEFAULT_METRICS_ID).orElseGet(() -> {
            PrepMetrics created = new PrepMetrics();
            created.setId(DEFAULT_METRICS_ID);
            return metricsRepository.save(created);
        });
    }

    public Map<String, Object> getSummary() {
        PrepMetrics metrics = getOrCreateMetrics();
        long companiesCount = companyRepository.count();
        long leetcodeCount = leetCodeProblemRepository.count();
        long completedActivities = metrics.getDsaCount() + metrics.getSqlCount() + companiesCount;
        int progress = (int) Math.min(Math.round((completedActivities / (double) TOTAL_PROGRESS_TARGET) * 100), 100);

        return Map.of(
                "dsaCount", metrics.getDsaCount(),
                "sqlCount", metrics.getSqlCount(),
                "companiesCount", companiesCount,
                "leetcodeCount", leetcodeCount,
                "streakCount", metrics.getStreakCount(),
                "lastPracticeDate", metrics.getLastPracticeDate() == null ? "" : metrics.getLastPracticeDate().toString(),
                "progressPercentage", progress
        );
    }

    public Map<String, Object> adjustCounter(String type, int delta) {
        PrepMetrics metrics = getOrCreateMetrics();
        if ("dsa".equalsIgnoreCase(type)) {
            metrics.setDsaCount(metrics.getDsaCount() + delta);
        } else if ("sql".equalsIgnoreCase(type)) {
            metrics.setSqlCount(metrics.getSqlCount() + delta);
        } else {
            throw new IllegalArgumentException("Unsupported counter type: " + type);
        }
        metricsRepository.save(metrics);
        return getSummary();
    }

    public record StreakResult(boolean alreadyMarked, Map<String, Object> summary) {}

    public StreakResult markTodayPractice() {
        PrepMetrics metrics = getOrCreateMetrics();
        LocalDate today = LocalDate.now();
        LocalDate last = metrics.getLastPracticeDate();

        if (today.equals(last)) {
            return new StreakResult(true, getSummary());
        }

        if (today.minusDays(1).equals(last)) {
            metrics.setStreakCount(metrics.getStreakCount() + 1);
        } else {
            metrics.setStreakCount(1);
        }
        metrics.setLastPracticeDate(today);
        metricsRepository.save(metrics);
        return new StreakResult(false, getSummary());
    }
}
