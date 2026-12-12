package com.placementprep.controller;

import com.placementprep.entity.Company;
import com.placementprep.repository.CompanyRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/companies")
public class CompanyController {

    private final CompanyRepository companyRepository;

    public CompanyController(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    @GetMapping
    public List<Company> getAllCompanies() {
        return companyRepository.findAllByOrderByIdAsc();
    }

    @PostMapping
    public ResponseEntity<?> addCompany(@Valid @RequestBody Company request) {
        String trimmedName = request.getName().trim();
        if (companyRepository.existsByNameIgnoreCase(trimmedName)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Company already exists!"));
        }
        Company company = new Company();
        company.setName(trimmedName);
        String status = request.getStatus();
        company.setStatus(status == null || status.isBlank() ? "Applied" : status.trim());
        return ResponseEntity.status(HttpStatus.CREATED).body(companyRepository.save(company));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        String status = payload.get("status");
        if (status == null || status.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Status is required"));
        }
        return companyRepository.findById(id)
                .map(company -> {
                    company.setStatus(status.trim());
                    return ResponseEntity.ok((Object) companyRepository.save(company));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCompany(@PathVariable Long id) {
        if (!companyRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        companyRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/latest")
    public ResponseEntity<Void> deleteLatestCompany() {
        return companyRepository.findTopByOrderByIdDesc()
                .map(company -> {
                    companyRepository.delete(company);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
