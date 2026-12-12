package com.placementprep.controller;

import com.placementprep.entity.LeetCodeProblem;
import com.placementprep.repository.LeetCodeProblemRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/problems")
public class LeetCodeController {

    private final LeetCodeProblemRepository problemRepository;

    public LeetCodeController(LeetCodeProblemRepository problemRepository) {
        this.problemRepository = problemRepository;
    }

    @GetMapping
    public List<LeetCodeProblem> getAllProblems() {
        return problemRepository.findAllByOrderByIdAsc();
    }

    @PostMapping
    public ResponseEntity<LeetCodeProblem> addProblem(@Valid @RequestBody LeetCodeProblem request) {
        LeetCodeProblem problem = new LeetCodeProblem();
        problem.setName(request.getName().trim());
        problem.setDifficulty(request.getDifficulty().trim());
        problem.setTopic(request.getTopic().trim());
        return ResponseEntity.status(HttpStatus.CREATED).body(problemRepository.save(problem));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProblem(@PathVariable Long id) {
        if (!problemRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        problemRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/latest")
    public ResponseEntity<Void> deleteLatestProblem() {
        return problemRepository.findTopByOrderByIdDesc()
                .map(problem -> {
                    problemRepository.delete(problem);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
