package com.smartagri.repository;

import com.smartagri.entity.Farmer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface FarmerRepository extends JpaRepository<Farmer, Long> {
    Optional<Farmer> findByUserId(Long userId);
    List<Farmer> findByState(String state);
    List<Farmer> findByDistrict(String district);
}
