package com.smartagri.repository;

import com.smartagri.entity.FertilizerRecommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FertilizerRecommendationRepository extends JpaRepository<FertilizerRecommendation, Long> {
    List<FertilizerRecommendation> findByFarmerIdOrderByCreatedAtDesc(Long farmerId);
}
