package com.placementprep;

import com.placementprep.controller.*;
import com.placementprep.entity.*;
import com.placementprep.repository.*;
import com.placementprep.service.MetricsService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest({
        DashboardController.class,
        CompanyController.class,
        LeetCodeController.class,
        PlannerController.class,
        ProfileController.class
})
@Import(MetricsService.class)
class ApiControllersTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private PrepMetricsRepository metricsRepository;

    @MockitoBean
    private CompanyRepository companyRepository;

    @MockitoBean
    private LeetCodeProblemRepository problemRepository;

    @MockitoBean
    private StudyTaskRepository taskRepository;

    @MockitoBean
    private UserProfileRepository profileRepository;

    @Test
    void dashboardSummaryComputesProgressAndCounts() throws Exception {
        PrepMetrics metrics = new PrepMetrics();
        metrics.setId(1L);
        metrics.setDsaCount(10);
        metrics.setSqlCount(5);
        metrics.setStreakCount(3);
        metrics.setLastPracticeDate(LocalDate.now());

        when(metricsRepository.findById(1L)).thenReturn(Optional.of(metrics));
        when(companyRepository.count()).thenReturn(5L);
        when(problemRepository.count()).thenReturn(7L);

        mockMvc.perform(get("/api/dashboard"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.dsaCount").value(10))
                .andExpect(jsonPath("$.sqlCount").value(5))
                .andExpect(jsonPath("$.companiesCount").value(5))
                .andExpect(jsonPath("$.leetcodeCount").value(7))
                .andExpect(jsonPath("$.streakCount").value(3))
                .andExpect(jsonPath("$.progressPercentage").value(20));
    }

    @Test
    void markStreakIncrementsFromYesterdayAndRejectsDuplicateToday() throws Exception {
        PrepMetrics yesterdayMetrics = new PrepMetrics();
        yesterdayMetrics.setId(1L);
        yesterdayMetrics.setStreakCount(4);
        yesterdayMetrics.setLastPracticeDate(LocalDate.now().minusDays(1));

        when(metricsRepository.findById(1L)).thenReturn(Optional.of(yesterdayMetrics));
        when(metricsRepository.save(any(PrepMetrics.class))).thenAnswer(inv -> inv.getArgument(0));
        when(companyRepository.count()).thenReturn(0L);
        when(problemRepository.count()).thenReturn(0L);

        mockMvc.perform(post("/api/dashboard/streak"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.streakCount").value(5));

        mockMvc.perform(post("/api/dashboard/streak"))
                .andExpect(status().isConflict());
    }

    @Test
    void companyCrudRejectsDuplicateAndCreatesCompany() throws Exception {
        when(companyRepository.existsByNameIgnoreCase("Google")).thenReturn(false);
        when(companyRepository.save(any(Company.class))).thenAnswer(inv -> {
            Company c = inv.getArgument(0);
            c.setId(1L);
            return c;
        });

        mockMvc.perform(post("/api/companies")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Google\",\"status\":\"Interview\"}"))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Google"))
                .andExpect(jsonPath("$.status").value("Interview"));

        when(companyRepository.existsByNameIgnoreCase("Google")).thenReturn(true);
        mockMvc.perform(post("/api/companies")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Google\",\"status\":\"Applied\"}"))
                .andExpect(status().isConflict());
    }

    @Test
    void problemsTasksAndProfileEndpointsWork() throws Exception {
        LeetCodeProblem problem = new LeetCodeProblem();
        problem.setId(1L);
        problem.setName("Two Sum");
        problem.setDifficulty("Easy");
        problem.setTopic("Arrays");
        when(problemRepository.findAllByOrderByIdAsc()).thenReturn(List.of(problem));

        mockMvc.perform(get("/api/problems"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Two Sum"));

        StudyTask task = new StudyTask();
        task.setId(2L);
        task.setName("Revise Joins");
        task.setTaskDate(LocalDate.of(2026, 12, 12));
        task.setCompleted(false);
        when(taskRepository.findById(2L)).thenReturn(Optional.of(task));
        when(taskRepository.save(any(StudyTask.class))).thenAnswer(inv -> inv.getArgument(0));

        mockMvc.perform(patch("/api/tasks/2/toggle"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.completed").value(true));

        when(profileRepository.findTopByOrderByIdAsc()).thenReturn(Optional.empty());
        mockMvc.perform(get("/api/profile"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.fullName").value(""));
    }
}
