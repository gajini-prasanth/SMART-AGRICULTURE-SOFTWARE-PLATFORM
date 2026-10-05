package com.smartagri.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "fertilizers")
public class Fertilizer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 150)
    private String name;

    @Column(nullable = false, length = 100)
    private String category;

    @Column(name = "npk_ratio", length = 50)
    private String npkRatio;

    @Column(name = "nitrogen_content", precision = 5, scale = 2)
    private BigDecimal nitrogenContent;

    @Column(name = "phosphorus_content", precision = 5, scale = 2)
    private BigDecimal phosphorusContent;

    @Column(name = "potassium_content", precision = 5, scale = 2)
    private BigDecimal potassiumContent;

    @Column(name = "suitable_crops", columnDefinition = "TEXT")
    private String suitableCrops;

    @Column(name = "application_guide", columnDefinition = "TEXT")
    private String applicationGuide;

    @Column(columnDefinition = "TEXT")
    private String precautions;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public Fertilizer() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getNpkRatio() { return npkRatio; }
    public void setNpkRatio(String npkRatio) { this.npkRatio = npkRatio; }

    public BigDecimal getNitrogenContent() { return nitrogenContent; }
    public void setNitrogenContent(BigDecimal nitrogenContent) { this.nitrogenContent = nitrogenContent; }

    public BigDecimal getPhosphorusContent() { return phosphorusContent; }
    public void setPhosphorusContent(BigDecimal phosphorusContent) { this.phosphorusContent = phosphorusContent; }

    public BigDecimal getPotassiumContent() { return potassiumContent; }
    public void setPotassiumContent(BigDecimal potassiumContent) { this.potassiumContent = potassiumContent; }

    public String getSuitableCrops() { return suitableCrops; }
    public void setSuitableCrops(String suitableCrops) { this.suitableCrops = suitableCrops; }

    public String getApplicationGuide() { return applicationGuide; }
    public void setApplicationGuide(String applicationGuide) { this.applicationGuide = applicationGuide; }

    public String getPrecautions() { return precautions; }
    public void setPrecautions(String precautions) { this.precautions = precautions; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
