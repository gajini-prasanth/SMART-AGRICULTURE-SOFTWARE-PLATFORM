package com.smartagri.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "crop_diseases")
public class CropDisease {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "crop_name", nullable = false, length = 100)
    private String cropName;

    @Column(name = "disease_name", nullable = false, length = 150)
    private String diseaseName;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String symptoms;

    @Column(name = "possible_causes", columnDefinition = "TEXT")
    private String possibleCauses;

    @Column(name = "recommended_treatment", columnDefinition = "TEXT", nullable = false)
    private String recommendedTreatment;

    @Column(name = "prevention_methods", columnDefinition = "TEXT", nullable = false)
    private String preventionMethods;

    @Column(length = 50)
    private String severity = "MODERATE";

    @Column(name = "image_example_url")
    private String imageExampleUrl;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public CropDisease() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCropName() { return cropName; }
    public void setCropName(String cropName) { this.cropName = cropName; }

    public String getDiseaseName() { return diseaseName; }
    public void setDiseaseName(String diseaseName) { this.diseaseName = diseaseName; }

    public String getSymptoms() { return symptoms; }
    public void setSymptoms(String symptoms) { this.symptoms = symptoms; }

    public String getPossibleCauses() { return possibleCauses; }
    public void setPossibleCauses(String possibleCauses) { this.possibleCauses = possibleCauses; }

    public String getRecommendedTreatment() { return recommendedTreatment; }
    public void setRecommendedTreatment(String recommendedTreatment) { this.recommendedTreatment = recommendedTreatment; }

    public String getPreventionMethods() { return preventionMethods; }
    public void setPreventionMethods(String preventionMethods) { this.preventionMethods = preventionMethods; }

    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }

    public String getImageExampleUrl() { return imageExampleUrl; }
    public void setImageExampleUrl(String imageExampleUrl) { this.imageExampleUrl = imageExampleUrl; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
