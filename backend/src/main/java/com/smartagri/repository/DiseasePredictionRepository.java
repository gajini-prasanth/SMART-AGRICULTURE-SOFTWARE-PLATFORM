package com.smartagri.repository;

import com.smartagri.entity.DiseasePrediction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface DiseasePredictionRepository extends JpaRepository<DiseasePrediction, Long> {
    List<DiseasePrediction> findByFarmerIdOrderByCreatedAtDesc(Long farmerId);
    List<DiseasePrediction> findByOrderByCreatedAtDesc();
}
