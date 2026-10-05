package com.smartagri.repository;

import com.smartagri.entity.ExpertQuery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ExpertQueryRepository extends JpaRepository<ExpertQuery, Long> {
    List<ExpertQuery> findByFarmerIdOrderByCreatedAtDesc(Long farmerId);
    List<ExpertQuery> findByExpertIdOrderByCreatedAtDesc(Long expertId);
    List<ExpertQuery> findByOrderByCreatedAtDesc();
    List<ExpertQuery> findByStatus(String status);
    long countByStatus(String status);
}
