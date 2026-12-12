package com.placementprep.repository;

import com.placementprep.entity.StudyTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudyTaskRepository extends JpaRepository<StudyTask, Long> {
    List<StudyTask> findAllByOrderByTaskDateAscIdAsc();
}
