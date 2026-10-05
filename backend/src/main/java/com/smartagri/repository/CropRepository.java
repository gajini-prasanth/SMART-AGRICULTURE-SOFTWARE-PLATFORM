package com.smartagri.repository;

import com.smartagri.entity.Crop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;
import java.util.List;

@Repository
public interface CropRepository extends JpaRepository<Crop, Long> {
    Optional<Crop> findByNameIgnoreCase(String name);
    List<Crop> findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(String name, String category);
}
