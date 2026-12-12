package com.placementprep.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "user_profile")
public class UserProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 100)
    private String fullName = "";

    @Column(nullable = false, length = 150)
    private String email = "";

    @Column(length = 150)
    private String college = "";

    @Column(length = 100)
    private String department = "";

    @Column(name = "updated_at")
    private Instant updatedAt;

    @PrePersist
    @PreUpdate
    void touch() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName == null ? "" : fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email == null ? "" : email; }

    public String getCollege() { return college; }
    public void setCollege(String college) { this.college = college == null ? "" : college; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department == null ? "" : department; }

    public Instant getUpdatedAt() { return updatedAt; }
}
