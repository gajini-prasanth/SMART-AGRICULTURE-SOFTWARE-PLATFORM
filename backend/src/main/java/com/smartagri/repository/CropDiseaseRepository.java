package com.smartagri.repository;

import com.smartagri.entity.CropDisease;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface CropDiseaseRepository extends JpaRepository<CropDisease, Long> {
    Optional<CropDisease> findByCropNameIgnoreCaseAndDiseaseNameIgnoreCase(String cropName, String diseaseName);
    List<CropDisease> findByCropNameIgnoreCase(String cropName);
    List<CropDisease> findByDiseaseNameContainingIgnoreCaseOrCropNameContainingIgnoreCase(String diseaseName, String cropName);
}
