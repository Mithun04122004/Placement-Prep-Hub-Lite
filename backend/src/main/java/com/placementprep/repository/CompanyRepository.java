package com.placementprep.repository;

import com.placementprep.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CompanyRepository extends JpaRepository<Company, Long> {
    boolean existsByNameIgnoreCase(String name);
    List<Company> findAllByOrderByIdAsc();
    Optional<Company> findTopByOrderByIdDesc();
}
