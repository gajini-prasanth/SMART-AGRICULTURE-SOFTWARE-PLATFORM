package com.smartagri.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "crops")
public class Crop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 100)
    private String name;

    @Column(name = "scientific_name", length = 150)
    private String scientificName;

    @Column(length = 50)
    private String category;

    @Column(length = 50)
    private String season;

    @Column(name = "min_temp", precision = 5, scale = 2)
    private BigDecimal minTemp;

    @Column(name = "max_temp", precision = 5, scale = 2)
    private BigDecimal maxTemp;

    @Column(name = "min_rainfall", precision = 7, scale = 2)
    private BigDecimal minRainfall;

    @Column(name = "max_rainfall", precision = 7, scale = 2)
    private BigDecimal maxRainfall;

    @Column(name = "optimal_ph_min", precision = 4, scale = 2)
    private BigDecimal optimalPhMin;

    @Column(name = "optimal_ph_max", precision = 4, scale = 2)
    private BigDecimal optimalPhMax;

    @Column(name = "duration_days")
    private Integer durationDays;

    @Column(name = "avg_yield_per_acre", precision = 10, scale = 2)
    private BigDecimal avgYieldPerAcre;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String guidance;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public Crop() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getScientificName() { return scientificName; }
    public void setScientificName(String scientificName) { this.scientificName = scientificName; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getSeason() { return season; }
    public void setSeason(String season) { this.season = season; }

    public BigDecimal getMinTemp() { return minTemp; }
    public void setMinTemp(BigDecimal minTemp) { this.minTemp = minTemp; }

    public BigDecimal getMaxTemp() { return maxTemp; }
    public void setMaxTemp(BigDecimal maxTemp) { this.maxTemp = maxTemp; }

    public BigDecimal getMinRainfall() { return minRainfall; }
    public void setMinRainfall(BigDecimal minRainfall) { this.minRainfall = minRainfall; }

    public BigDecimal getMaxRainfall() { return maxRainfall; }
    public void setMaxRainfall(BigDecimal maxRainfall) { this.maxRainfall = maxRainfall; }

    public BigDecimal getOptimalPhMin() { return optimalPhMin; }
    public void setOptimalPhMin(BigDecimal optimalPhMin) { this.optimalPhMin = optimalPhMin; }

    public BigDecimal getOptimalPhMax() { return optimalPhMax; }
    public void setOptimalPhMax(BigDecimal optimalPhMax) { this.optimalPhMax = optimalPhMax; }

    public Integer getDurationDays() { return durationDays; }
    public void setDurationDays(Integer durationDays) { this.durationDays = durationDays; }

    public BigDecimal getAvgYieldPerAcre() { return avgYieldPerAcre; }
    public void setAvgYieldPerAcre(BigDecimal avgYieldPerAcre) { this.avgYieldPerAcre = avgYieldPerAcre; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getGuidance() { return guidance; }
    public void setGuidance(String guidance) { this.guidance = guidance; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
