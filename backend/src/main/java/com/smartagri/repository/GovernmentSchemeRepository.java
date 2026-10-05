package com.smartagri.repository;

import com.smartagri.entity.GovernmentScheme;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface GovernmentSchemeRepository extends JpaRepository<GovernmentScheme, Long> {
    List<GovernmentScheme> findByIsActiveTrue();
    List<GovernmentScheme> findBySchemeNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String name, String desc);
}
