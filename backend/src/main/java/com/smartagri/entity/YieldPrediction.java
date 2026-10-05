package com.smartagri.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "yield_predictions")
public class YieldPrediction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id")
    private Farmer farmer;

    @Column(nullable = false, length = 100)
    private String crop;

    @Column(nullable = false, length = 150)
    private String location;

    @Column(name = "farm_size_acres", precision = 10, scale = 2, nullable = false)
    private BigDecimal farmSizeAcres;

    @Column(name = "soil_type", length = 100)
    private String soilType;

    @Column(precision = 7, scale = 2)
    private BigDecimal rainfall;

    @Column(precision = 5, scale = 2)
    private BigDecimal temperature;

    @Column(precision = 5, scale = 2)
    private BigDecimal humidity;

    @Column(name = "fertilizer_used", length = 150)
    private String fertilizerUsed;

    @Column(name = "previous_yield", precision = 10, scale = 2)
    private BigDecimal previousYield;

    @Column(length = 50)
    private String season;

    @Column(name = "estimated_yield_per_acre", precision = 10, scale = 2, nullable = false)
    private BigDecimal estimatedYieldPerAcre;

    @Column(name = "total_expected_production", precision = 10, scale = 2, nullable = false)
    private BigDecimal totalExpectedProduction;

    @Column(name = "confidence_interval", length = 100)
    private String confidenceInterval;

    @Column(name = "influencing_factors", columnDefinition = "TEXT")
    private String influencingFactors;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public YieldPrediction() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Farmer getFarmer() { return farmer; }
    public void setFarmer(Farmer farmer) { this.farmer = farmer; }

    public String getCrop() { return crop; }
    public void setCrop(String crop) { this.crop = crop; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public BigDecimal getFarmSizeAcres() { return farmSizeAcres; }
    public void setFarmSizeAcres(BigDecimal farmSizeAcres) { this.farmSizeAcres = farmSizeAcres; }

    public String getSoilType() { return soilType; }
    public void setSoilType(String soilType) { this.soilType = soilType; }

    public BigDecimal getRainfall() { return rainfall; }
    public void setRainfall(BigDecimal rainfall) { this.rainfall = rainfall; }

    public BigDecimal getTemperature() { return temperature; }
    public void setTemperature(BigDecimal temperature) { this.temperature = temperature; }

    public BigDecimal getHumidity() { return humidity; }
    public void setHumidity(BigDecimal humidity) { this.humidity = humidity; }

    public String getFertilizerUsed() { return fertilizerUsed; }
    public void setFertilizerUsed(String fertilizerUsed) { this.fertilizerUsed = fertilizerUsed; }

    public BigDecimal getPreviousYield() { return previousYield; }
    public void setPreviousYield(BigDecimal previousYield) { this.previousYield = previousYield; }

    public String getSeason() { return season; }
    public void setSeason(String season) { this.season = season; }

    public BigDecimal getEstimatedYieldPerAcre() { return estimatedYieldPerAcre; }
    public void setEstimatedYieldPerAcre(BigDecimal estimatedYieldPerAcre) { this.estimatedYieldPerAcre = estimatedYieldPerAcre; }

    public BigDecimal getTotalExpectedProduction() { return totalExpectedProduction; }
    public void setTotalExpectedProduction(BigDecimal totalExpectedProduction) { this.totalExpectedProduction = totalExpectedProduction; }

    public String getConfidenceInterval() { return confidenceInterval; }
    public void setConfidenceInterval(String confidenceInterval) { this.confidenceInterval = confidenceInterval; }

    public String getInfluencingFactors() { return influencingFactors; }
    public void setInfluencingFactors(String influencingFactors) { this.influencingFactors = influencingFactors; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
