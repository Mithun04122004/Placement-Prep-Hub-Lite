package com.placementprep.repository;

import com.placementprep.entity.LeetCodeProblem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LeetCodeProblemRepository extends JpaRepository<LeetCodeProblem, Long> {
    List<LeetCodeProblem> findAllByOrderByIdAsc();
    Optional<LeetCodeProblem> findTopByOrderByIdDesc();
}
