package com.smartagri.repository;

import com.smartagri.entity.Fertilizer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface FertilizerRepository extends JpaRepository<Fertilizer, Long> {
    Optional<Fertilizer> findByNameIgnoreCase(String name);
    List<Fertilizer> findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(String name, String category);
}
