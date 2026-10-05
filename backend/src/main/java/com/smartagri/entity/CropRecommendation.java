package com.smartagri.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "crop_recommendations")
public class CropRecommendation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "farmer_id")
    private Farmer farmer;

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

    @Column(precision = 5, scale = 2, nullable = false)
    private BigDecimal temperature;

    @Column(precision = 5, scale = 2, nullable = false)
    private BigDecimal humidity;

    @Column(precision = 7, scale = 2, nullable = false)
    private BigDecimal rainfall;

    @Column(length = 50)
    private String season;

    @Column(name = "farm_size_acres", precision = 10, scale = 2)
    private BigDecimal farmSizeAcres;

    @Column(name = "recommended_crop_1", nullable = false, length = 100)
    private String recommendedCrop1;

    @Column(name = "score_1", precision = 5, scale = 2)
    private BigDecimal score1;

    @Column(name = "recommended_crop_2", length = 100)
    private String recommendedCrop2;

    @Column(name = "score_2", precision = 5, scale = 2)
    private BigDecimal score2;

    @Column(name = "recommended_crop_3", length = 100)
    private String recommendedCrop3;

    @Column(name = "score_3", precision = 5, scale = 2)
    private BigDecimal score3;

    @Column(columnDefinition = "TEXT")
    private String reasoning;

    @Column(name = "farming_guidance", columnDefinition = "TEXT")
    private String farmingGuidance;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public CropRecommendation() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Farmer getFarmer() { return farmer; }
    public void setFarmer(Farmer farmer) { this.farmer = farmer; }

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

    public BigDecimal getTemperature() { return temperature; }
    public void setTemperature(BigDecimal temperature) { this.temperature = temperature; }

    public BigDecimal getHumidity() { return humidity; }
    public void setHumidity(BigDecimal humidity) { this.humidity = humidity; }

    public BigDecimal getRainfall() { return rainfall; }
    public void setRainfall(BigDecimal rainfall) { this.rainfall = rainfall; }

    public String getSeason() { return season; }
    public void setSeason(String season) { this.season = season; }

    public BigDecimal getFarmSizeAcres() { return farmSizeAcres; }
    public void setFarmSizeAcres(BigDecimal farmSizeAcres) { this.farmSizeAcres = farmSizeAcres; }

    public String getRecommendedCrop1() { return recommendedCrop1; }
    public void setRecommendedCrop1(String recommendedCrop1) { this.recommendedCrop1 = recommendedCrop1; }

    public BigDecimal getScore1() { return score1; }
    public void setScore1(BigDecimal score1) { this.score1 = score1; }

    public String getRecommendedCrop2() { return recommendedCrop2; }
    public void setRecommendedCrop2(String recommendedCrop2) { this.recommendedCrop2 = recommendedCrop2; }

    public BigDecimal getScore2() { return score2; }
    public void setScore2(BigDecimal score2) { this.score2 = score2; }

    public String getRecommendedCrop3() { return recommendedCrop3; }
    public void setRecommendedCrop3(String recommendedCrop3) { this.recommendedCrop3 = recommendedCrop3; }

    public BigDecimal getScore3() { return score3; }
    public void setScore3(BigDecimal score3) { this.score3 = score3; }

    public String getReasoning() { return reasoning; }
    public void setReasoning(String reasoning) { this.reasoning = reasoning; }

    public String getFarmingGuidance() { return farmingGuidance; }
    public void setFarmingGuidance(String farmingGuidance) { this.farmingGuidance = farmingGuidance; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
