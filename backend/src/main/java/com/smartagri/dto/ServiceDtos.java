package com.smartagri.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class ServiceDtos {

    public static class FarmRequest {
        private String farmName;
        private String location;
        private BigDecimal areaAcres;
        private String soilType;
        private String irrigationType;
        private String currentCrop;
        private String previousCrop;
        private LocalDate plantingDate;
        private LocalDate expectedHarvestDate;
        private String status = "ACTIVE";

        public String getFarmName() { return farmName; }
        public void setFarmName(String farmName) { this.farmName = farmName; }
        public String getLocation() { return location; }
        public void setLocation(String location) { this.location = location; }
        public BigDecimal getAreaAcres() { return areaAcres; }
        public void setAreaAcres(BigDecimal areaAcres) { this.areaAcres = areaAcres; }
        public String getSoilType() { return soilType; }
        public void setSoilType(String soilType) { this.soilType = soilType; }
        public String getIrrigationType() { return irrigationType; }
        public void setIrrigationType(String irrigationType) { this.irrigationType = irrigationType; }
        public String getCurrentCrop() { return currentCrop; }
        public void setCurrentCrop(String currentCrop) { this.currentCrop = currentCrop; }
        public String getPreviousCrop() { return previousCrop; }
        public void setPreviousCrop(String previousCrop) { this.previousCrop = previousCrop; }
        public LocalDate getPlantingDate() { return plantingDate; }
        public void setPlantingDate(LocalDate plantingDate) { this.plantingDate = plantingDate; }
        public LocalDate getExpectedHarvestDate() { return expectedHarvestDate; }
        public void setExpectedHarvestDate(LocalDate expectedHarvestDate) { this.expectedHarvestDate = expectedHarvestDate; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }

    public static class CropRecommendationInput {
        private String soilType;
        private BigDecimal soilPh;
        private BigDecimal nitrogen;
        private BigDecimal phosphorus;
        private BigDecimal potassium;
        private BigDecimal temperature;
        private BigDecimal humidity;
        private BigDecimal rainfall;
        private String season;
        private BigDecimal farmSizeAcres;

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
    }

    public static class FertilizerGuidanceInput {
        private String crop;
        private String soilType;
        private BigDecimal soilPh;
        private BigDecimal nitrogen;
        private BigDecimal phosphorus;
        private BigDecimal potassium;
        private String growthStage;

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
    }

    public static class YieldPredictionInput {
        private String crop;
        private String location;
        private BigDecimal farmSizeAcres;
        private String soilType;
        private BigDecimal rainfall;
        private BigDecimal temperature;
        private BigDecimal humidity;
        private String fertilizerUsed;
        private BigDecimal previousYield;
        private String season;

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
    }

    public static class QuerySubmitRequest {
        private String subject;
        private String message;
        private Long diseasePredictionId;
        private String priority = "MEDIUM";
        private String imageUrl;

        public String getSubject() { return subject; }
        public void setSubject(String subject) { this.subject = subject; }
        public String getMessage() { return message; }
        public void setMessage(String message) { this.message = message; }
        public Long getDiseasePredictionId() { return diseasePredictionId; }
        public void setDiseasePredictionId(Long diseasePredictionId) { this.diseasePredictionId = diseasePredictionId; }
        public String getPriority() { return priority; }
        public void setPriority(String priority) { this.priority = priority; }
        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    }

    public static class QueryResponseRequest {
        private String responseText;
        private String recommendedAction;
        private String treatmentPlan;

        public String getResponseText() { return responseText; }
        public void setResponseText(String responseText) { this.responseText = responseText; }
        public String getRecommendedAction() { return recommendedAction; }
        public void setRecommendedAction(String recommendedAction) { this.recommendedAction = recommendedAction; }
        public String getTreatmentPlan() { return treatmentPlan; }
        public void setTreatmentPlan(String treatmentPlan) { this.treatmentPlan = treatmentPlan; }
    }
}
