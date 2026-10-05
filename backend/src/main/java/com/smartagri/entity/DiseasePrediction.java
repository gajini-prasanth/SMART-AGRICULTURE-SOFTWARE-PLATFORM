package com.smartagri.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "disease_predictions")
public class DiseasePrediction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id")
    private Farmer farmer;

    @Column(name = "crop_name", nullable = false, length = 100)
    private String cropName;

    @Column(name = "detected_disease", nullable = false, length = 150)
    private String detectedDisease;

    @Column(name = "confidence_score", precision = 5, scale = 2, nullable = false)
    private BigDecimal confidenceScore;

    @Column(name = "image_path", nullable = false)
    private String imagePath;

    @Column(name = "image_filename", nullable = false)
    private String imageFilename;

    @Column(columnDefinition = "TEXT")
    private String symptoms;

    @Column(name = "possible_causes", columnDefinition = "TEXT")
    private String possibleCauses;

    @Column(name = "treatment_recommendation", columnDefinition = "TEXT")
    private String treatmentRecommendation;

    @Column(name = "prevention_methods", columnDefinition = "TEXT")
    private String preventionMethods;

    @Column(name = "is_verified_by_expert")
    private Boolean isVerifiedByExpert = false;

    @Column(name = "expert_notes", columnDefinition = "TEXT")
    private String expertNotes;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public DiseasePrediction() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Farmer getFarmer() { return farmer; }
    public void setFarmer(Farmer farmer) { this.farmer = farmer; }

    public String getCropName() { return cropName; }
    public void setCropName(String cropName) { this.cropName = cropName; }

    public String getDetectedDisease() { return detectedDisease; }
    public void setDetectedDisease(String detectedDisease) { this.detectedDisease = detectedDisease; }

    public BigDecimal getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(BigDecimal confidenceScore) { this.confidenceScore = confidenceScore; }

    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }

    public String getImageFilename() { return imageFilename; }
    public void setImageFilename(String imageFilename) { this.imageFilename = imageFilename; }

    public String getSymptoms() { return symptoms; }
    public void setSymptoms(String symptoms) { this.symptoms = symptoms; }

    public String getPossibleCauses() { return possibleCauses; }
    public void setPossibleCauses(String possibleCauses) { this.possibleCauses = possibleCauses; }

    public String getTreatmentRecommendation() { return treatmentRecommendation; }
    public void setTreatmentRecommendation(String treatmentRecommendation) { this.treatmentRecommendation = treatmentRecommendation; }

    public String getPreventionMethods() { return preventionMethods; }
    public void setPreventionMethods(String preventionMethods) { this.preventionMethods = preventionMethods; }

    public Boolean getIsVerifiedByExpert() { return isVerifiedByExpert; }
    public void setIsVerifiedByExpert(Boolean isVerifiedByExpert) { this.isVerifiedByExpert = isVerifiedByExpert; }

    public String getExpertNotes() { return expertNotes; }
    public void setExpertNotes(String expertNotes) { this.expertNotes = expertNotes; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
