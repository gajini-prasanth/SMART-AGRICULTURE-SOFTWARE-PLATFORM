package com.smartagri.repository;

import com.smartagri.entity.ExpertResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ExpertResponseRepository extends JpaRepository<ExpertResponse, Long> {
    List<ExpertResponse> findByQueryId(Long queryId);
}
