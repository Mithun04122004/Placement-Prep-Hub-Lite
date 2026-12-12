package com.placementprep.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

@Entity
@Table(name = "leetcode_problems")
public class LeetCodeProblem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Problem name is required")
    @Column(nullable = false, length = 200)
    private String name;

    @NotBlank(message = "Difficulty is required")
    @Column(nullable = false, length = 20)
    private String difficulty;

    @NotBlank(message = "Topic is required")
    @Column(nullable = false, length = 100)
    private String topic;

    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getTopic() { return topic; }
    public void setTopic(String topic) { this.topic = topic; }

    public Instant getCreatedAt() { return createdAt; }
}
