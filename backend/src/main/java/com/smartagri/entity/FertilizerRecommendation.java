package com.smartagri.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "fertilizer_recommendations")
public class FertilizerRecommendation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id")
    private Farmer farmer;

    @Column(nullable = false, length = 100)
    private String crop;

    @Column(name = "soil_type", nullable = false, length = 100)
    private String soilType;

    @Column(name = "soil_ph", precision = 4, scale = 2, nullable = false)
    private BigDecimal soilPh;

    @Column(precision = 6, scale = 2, nullable = false)
    private BigDecimal nitrogen;

    @Column(precision = 6, scale = 2, nullable = false)
    private BigDecimal phosphorus;

    @Column(precision = 6, scale = 2, nullable = false)
    private BigDecimal potassium;

    @Column(name = "growth_stage", length = 100)
    private String growthStage;

    @Column(name = "nutrient_status")
    private String nutrientStatus;

    @Column(name = "recommended_fertilizer", nullable = false)
    private String recommendedFertilizer;

    @Column(name = "application_dosage")
    private String applicationDosage;

    @Column(name = "application_timing")
    private String applicationTiming;

    @Column(columnDefinition = "TEXT")
    private String precautions;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public FertilizerRecommendation() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Farmer getFarmer() { return farmer; }
    public void setFarmer(Farmer farmer) { this.farmer = farmer; }

    public String getCrop() { return crop; }
    public void setCrop(String crop) { this.crop = crop; }

    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }

    public BigDecimal getSoilPh() { return soilPh; }
    public void setSoilPh(BigDecimal soilPh) { this.soilPh = soilPh; }

    public BigDecimal getNitrogen() { return nitrogen; }
    public void setNitrogen(BigDecimal nitrogen) { this.nitrogen = nitrogen; }

    public BigDecimal getPhosphorus() { return phosphorus; }
    public void setPhosphorus(BigDecimal phosphorus) { this.phosphorus = phosphorus; }

    public BigDecimal getPotassium() { return potassium; }
    public void setPotassium(BigDecimal potassium) { this.potassium = potassium; }

    public String getGrowthStage() { return growthStage; }
    public void setGrowthStage(String growthStage) { this.growthStage = growthStage; }

    public String getNutrientStatus() { return nutrientStatus; }
    public void setNutrientStatus(String nutrientStatus) { this.nutrientStatus = nutrientStatus; }

    public String getRecommendedFertilizer() { return recommendedFertilizer; }
    public void setRecommendedFertilizer(String recommendedFertilizer) { this.recommendedFertilizer = recommendedFertilizer; }

    public String getApplicationDosage() { return applicationDosage; }
    public void setApplicationDosage(String applicationDosage) { this.applicationDosage = applicationDosage; }

    public String getApplicationTiming() { return applicationTiming; }
    public void setApplicationTiming(String applicationTiming) { this.applicationTiming = applicationTiming; }

    public String getPrecautions() { return precautions; }
    public void setPrecautions(String precautions) { this.precautions = precautions; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
