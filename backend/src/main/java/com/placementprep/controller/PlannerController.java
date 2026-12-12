package com.placementprep.controller;

import com.placementprep.entity.StudyTask;
import com.placementprep.repository.StudyTaskRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class PlannerController {

    private final StudyTaskRepository taskRepository;

    public PlannerController(StudyTaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @GetMapping
    public List<StudyTask> getAllTasks() {
        return taskRepository.findAllByOrderByTaskDateAscIdAsc();
    }

    @PostMapping
    public ResponseEntity<StudyTask> addTask(@Valid @RequestBody StudyTask request) {
        StudyTask task = new StudyTask();
        task.setName(request.getName().trim());
        task.setTaskDate(request.getTaskDate());
        task.setCompleted(false);
        return ResponseEntity.status(HttpStatus.CREATED).body(taskRepository.save(task));
    }

    @PatchMapping("/{id}/toggle")
    public ResponseEntity<StudyTask> toggleTask(@PathVariable Long id) {
        return taskRepository.findById(id)
                .map(task -> {
                    task.setCompleted(!task.isCompleted());
                    return ResponseEntity.ok(taskRepository.save(task));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        if (!taskRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        taskRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
