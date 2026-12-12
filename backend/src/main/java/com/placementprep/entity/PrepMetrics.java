package com.placementprep.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "prep_metrics")
public class PrepMetrics {

    @Id
    private Long id = 1L;

    @Column(name = "dsa_count", nullable = false)
    private int dsaCount = 0;

    @Column(name = "sql_count", nullable = false)
    private int sqlCount = 0;

    @Column(name = "streak_count", nullable = false)
    private int streakCount = 0;

    @Column(name = "last_practice_date")
    private LocalDate lastPracticeDate;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public int getDsaCount() { return dsaCount; }
    public void setDsaCount(int dsaCount) { this.dsaCount = Math.max(0, dsaCount); }

    public int getSqlCount() { return sqlCount; }
    public void setSqlCount(int sqlCount) { this.sqlCount = Math.max(0, sqlCount); }

    public int getStreakCount() { return streakCount; }
    public void setStreakCount(int streakCount) { this.streakCount = Math.max(0, streakCount); }

    public LocalDate getLastPracticeDate() { return lastPracticeDate; }
    public void setLastPracticeDate(LocalDate lastPracticeDate) { this.lastPracticeDate = lastPracticeDate; }
}
