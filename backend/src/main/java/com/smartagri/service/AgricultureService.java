package com.smartagri.service;

import com.smartagri.dto.ServiceDtos;
import com.smartagri.entity.*;
import com.smartagri.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.FileOutputStream;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Service
public class AgricultureService {

    @Autowired
    private FarmRepository farmRepository;

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private CropRepository cropRepository;

    @Autowired
    private CropDiseaseRepository cropDiseaseRepository;

    @Autowired
    private DiseasePredictionRepository diseasePredictionRepository;

    @Autowired
    private CropRecommendationRepository cropRecommendationRepository;

    @Autowired
    private FertilizerRepository fertilizerRepository;

    @Autowired
    private FertilizerRecommendationRepository fertilizerRecommendationRepository;

    @Autowired
    private MarketPriceRepository marketPriceRepository;

    @Autowired
    private YieldPredictionRepository yieldPredictionRepository;

    @Autowired
    private GovernmentSchemeRepository schemeRepository;

    @Autowired
    private ExpertQueryRepository queryRepository;

    @Autowired
    private ExpertResponseRepository responseRepository;

    @Autowired
    private ExpertRepository expertRepository;

    @Autowired
    private ArticleRepository articleRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @Autowired
    private RestTemplate restTemplate;

    @Value("${app.ml.service-url:http://127.0.0.1:8000}")
    private String mlServiceUrl;

    // --- FARMS MANAGEMENT ---
    public List<Farm> getFarmsByFarmerId(Long farmerId) {
        return farmRepository.findByFarmerId(farmerId);
    }

    public Farm createFarm(Long farmerId, ServiceDtos.FarmRequest req) {
        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() -> new RuntimeException("Farmer profile not found for id: " + farmerId));
        Farm farm = new Farm();
        farm.setFarmer(farmer);
        farm.setFarmName(req.getFarmName());
        farm.setLocation(req.getLocation());
        farm.setAreaAcres(req.getAreaAcres());
        farm.setSoilType(req.getSoilType());
        farm.setIrrigationType(req.getIrrigationType());
        farm.setCurrentCrop(req.getCurrentCrop());
        farm.setPreviousCrop(req.getPreviousCrop());
        farm.setPlantingDate(req.getPlantingDate());
        farm.setExpectedHarvestDate(req.getExpectedHarvestDate());
        farm.setStatus(req.getStatus() != null ? req.getStatus() : "ACTIVE");
        return farmRepository.save(farm);
    }

    public Farm updateFarm(Long farmId, ServiceDtos.FarmRequest req) {
        Farm farm = farmRepository.findById(farmId)
                .orElseThrow(() -> new RuntimeException("Farm not found with id: " + farmId));
        farm.setFarmName(req.getFarmName());
        farm.setLocation(req.getLocation());
        farm.setAreaAcres(req.getAreaAcres());
        farm.setSoilType(req.getSoilType());
        farm.setIrrigationType(req.getIrrigationType());
        farm.setCurrentCrop(req.getCurrentCrop());
        farm.setPreviousCrop(req.getPreviousCrop());
        farm.setPlantingDate(req.getPlantingDate());
        farm.setExpectedHarvestDate(req.getExpectedHarvestDate());
        if (req.getStatus() != null) farm.setStatus(req.getStatus());
        return farmRepository.save(farm);
    }

    public void deleteFarm(Long farmId) {
        farmRepository.deleteById(farmId);
    }

    // --- CROP RECOMMENDATION ---
    public Map<String, Object> recommendCrops(Long farmerId, ServiceDtos.CropRecommendationInput req) {
        try {
            Map<String, Object> mlReq = new HashMap<>();
            mlReq.put("nitrogen", req.getNitrogen().doubleValue());
            mlReq.put("phosphorus", req.getPhosphorus().doubleValue());
            mlReq.put("potassium", req.getPotassium().doubleValue());
            mlReq.put("temperature", req.getTemperature().doubleValue());
            mlReq.put("humidity", req.getHumidity().doubleValue());
            mlReq.put("soil_ph", req.getSoilPh().doubleValue());
            mlReq.put("rainfall", req.getRainfall().doubleValue());
            mlReq.put("top_k", 3);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(mlReq, headers);

            ResponseEntity<Map> response = restTemplate.postForEntity(
                    mlServiceUrl + "/api/ml/crop-recommendation", entity, Map.class);

            List<Map<String, Object>> recs = (List<Map<String, Object>>) response.getBody().get("recommendations");

            String c1 = recs.size() > 0 ? (String) recs.get(0).get("crop") : "Rice";
            Double s1 = recs.size() > 0 ? ((Number) recs.get(0).get("confidence_score")).doubleValue() : 88.0;

            String c2 = recs.size() > 1 ? (String) recs.get(1).get("crop") : "Maize";
            Double s2 = recs.size() > 1 ? ((Number) recs.get(1).get("confidence_score")).doubleValue() : 75.0;

            String c3 = recs.size() > 2 ? (String) recs.get(2).get("crop") : "Groundnut";
            Double s3 = recs.size() > 2 ? ((Number) recs.get(2).get("confidence_score")).doubleValue() : 65.0;

            String reasoning = String.format("Soil pH %.1f with N:%.0f, P:%.0f, K:%.0f at %.1f C temperature and %.0f mm rainfall indicates ideal bio-climatic conditions for %s.",
                    req.getSoilPh(), req.getNitrogen(), req.getPhosphorus(), req.getPotassium(), req.getTemperature(), req.getRainfall(), c1);

            String guidance = String.format("Prepare seedbeds with 2-3 deep plowings. Ensure basal NPK placement and initiate irrigation cycles according to crop canopy expansion.", c1);

            // Save record
            Farmer farmer = (farmerId != null) ? farmerRepository.findById(farmerId).orElse(null) : null;
            CropRecommendation saved = new CropRecommendation();
            saved.setFarmer(farmer);
            saved.setSoilType(req.getSoilType() != null ? req.getSoilType() : "Loamy");
            saved.setSoilPh(req.getSoilPh());
            saved.setNitrogen(req.getNitrogen());
            saved.setPhosphorus(req.getPhosphorus());
            saved.setPotassium(req.getPotassium());
            saved.setTemperature(req.getTemperature());
            saved.setHumidity(req.getHumidity());
            saved.setRainfall(req.getRainfall());
            saved.setSeason(req.getSeason() != null ? req.getSeason() : "Kharif");
            saved.setFarmSizeAcres(req.getFarmSizeAcres() != null ? req.getFarmSizeAcres() : BigDecimal.valueOf(5.0));
            saved.setRecommendedCrop1(c1);
            saved.setScore1(BigDecimal.valueOf(s1));
            saved.setRecommendedCrop2(c2);
            saved.setScore2(BigDecimal.valueOf(s2));
            saved.setRecommendedCrop3(c3);
            saved.setScore3(BigDecimal.valueOf(s3));
            saved.setReasoning(reasoning);
            saved.setFarmingGuidance(guidance);
            cropRecommendationRepository.save(saved);

            Map<String, Object> result = new HashMap<>();
            result.put("recommendations", recs);
            result.put("reasoning", reasoning);
            result.put("farmingGuidance", guidance);
            result.put("savedId", saved.getId());
            return result;
        } catch (Exception e) {
            throw new RuntimeException("Error executing crop recommendation ML pipeline: " + e.getMessage());
        }
    }

    // --- YIELD PREDICTION ---
    public Map<String, Object> predictYield(Long farmerId, ServiceDtos.YieldPredictionInput req) {
        try {
            Map<String, Object> mlReq = new HashMap<>();
            mlReq.put("crop", req.getCrop());
            mlReq.put("farm_size", req.getFarmSizeAcres().doubleValue());
            mlReq.put("rainfall", req.getRainfall() != null ? req.getRainfall().doubleValue() : 850.0);
            mlReq.put("temperature", req.getTemperature() != null ? req.getTemperature().doubleValue() : 28.0);
            mlReq.put("humidity", req.getHumidity() != null ? req.getHumidity().doubleValue() : 65.0);
            mlReq.put("nitrogen", 90.0);
            mlReq.put("phosphorus", 50.0);
            mlReq.put("potassium", 40.0);
            mlReq.put("previous_yield", req.getPreviousYield() != null ? req.getPreviousYield().doubleValue() : 18.0);

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(mlReq, headers);

            ResponseEntity<Map> response = restTemplate.postForEntity(
                    mlServiceUrl + "/api/ml/yield-prediction", entity, Map.class);

            Map<String, Object> pred = (Map<String, Object>) response.getBody().get("prediction");

            Double estYield = ((Number) pred.get("estimated_yield_per_acre")).doubleValue();
            Double totProd = ((Number) pred.get("total_expected_production")).doubleValue();
            String range = (String) pred.get("confidence_range");
            List<String> factors = (List<String>) pred.get("influencing_factors");

            Farmer farmer = (farmerId != null) ? farmerRepository.findById(farmerId).orElse(null) : null;
            YieldPrediction yp = new YieldPrediction();
            yp.setFarmer(farmer);
            yp.setCrop(req.getCrop());
            yp.setLocation(req.getLocation());
            yp.setFarmSizeAcres(req.getFarmSizeAcres());
            yp.setSoilType(req.getSoilType() != null ? req.getSoilType() : "Loamy");
            yp.setRainfall(req.getRainfall());
            yp.setTemperature(req.getTemperature());
            yp.setHumidity(req.getHumidity());
            yp.setFertilizerUsed(req.getFertilizerUsed());
            yp.setPreviousYield(req.getPreviousYield());
            yp.setSeason(req.getSeason());
            yp.setEstimatedYieldPerAcre(BigDecimal.valueOf(estYield));
            yp.setTotalExpectedProduction(BigDecimal.valueOf(totProd));
            yp.setConfidenceInterval(range);
            yp.setInfluencingFactors(String.join("; ", factors));
            yieldPredictionRepository.save(yp);

            Map<String, Object> out = new HashMap<>();
            out.put("estimatedYieldPerAcre", estYield);
            out.put("totalExpectedProduction", totProd);
            out.put("unit", "Quintals / Acre");
            out.put("totalUnit", "Quintals");
            out.put("confidenceInterval", range);
            out.put("influencingFactors", factors);
            out.put("savedId", yp.getId());
            return out;
        } catch (Exception e) {
            throw new RuntimeException("Error executing yield prediction ML model: " + e.getMessage());
        }
    }

    // --- DISEASE PREDICTION FROM IMAGE ---
    public Map<String, Object> detectDisease(Long farmerId, String cropHint, MultipartFile file) {
        try {
            // 1. Validate file
            String orig = file.getOriginalFilename();
            if (orig == null) orig = "uploaded_leaf.jpg";
            String ext = orig.substring(orig.lastIndexOf('.')).toLowerCase();
            if (!Arrays.asList(".jpg", ".jpeg", ".png", ".webp").contains(ext)) {
                throw new RuntimeException("Only JPG, JPEG, PNG, and WEBP formats are supported.");
            }

            // 2. Save file locally
            File dir = new File("uploads/diseases");
            if (!dir.exists()) dir.mkdirs();
            String savedFileName = System.currentTimeMillis() + "_" + UUID.randomUUID().toString().substring(0, 8) + ext;
            File targetFile = new File(dir, savedFileName);
            try (FileOutputStream fos = new FileOutputStream(targetFile)) {
                fos.write(file.getBytes());
            }

            // 3. Send to Python ML Service for CV Classification
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("image", new FileSystemResource(targetFile));
            body.add("crop_hint", cropHint != null ? cropHint : "Tomato");

            HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
            ResponseEntity<Map> response = restTemplate.postForEntity(
                    mlServiceUrl + "/api/ml/disease-classification", requestEntity, Map.class);

            Map<String, Object> res = (Map<String, Object>) response.getBody().get("result");

            String detectedCrop = (String) res.get("crop_name");
            String disease = (String) res.get("detected_disease");
            Double confidence = ((Number) res.get("confidence_percentage")).doubleValue();
            String symptoms = (String) res.get("symptoms");
            String causes = (String) res.get("possible_causes");
            String actions = (String) res.get("recommended_actions");
            String prevention = (String) res.get("prevention_methods");

            Farmer farmer = (farmerId != null) ? farmerRepository.findById(farmerId).orElse(null) : null;
            DiseasePrediction dp = new DiseasePrediction();
            dp.setFarmer(farmer);
            dp.setCropName(detectedCrop);
            dp.setDetectedDisease(disease);
            dp.setConfidenceScore(BigDecimal.valueOf(confidence));
            dp.setImagePath("uploads/diseases/" + savedFileName);
            dp.setImageFilename(savedFileName);
            dp.setSymptoms(symptoms);
            dp.setPossibleCauses(causes);
            dp.setTreatmentRecommendation(actions);
            dp.setPreventionMethods(prevention);
            dp.setIsVerifiedByExpert(false);
            diseasePredictionRepository.save(dp);

            Map<String, Object> output = new HashMap<>(res);
            output.put("id", dp.getId());
            output.put("imagePath", "/uploads/diseases/" + savedFileName);
            output.put("filename", savedFileName);
            return output;
        } catch (Exception e) {
            throw new RuntimeException("Disease detection error: " + e.getMessage());
        }
    }

    // --- FERTILIZER GUIDANCE ---
    public Map<String, Object> getFertilizerGuidance(Long farmerId, ServiceDtos.FertilizerGuidanceInput req) {
        String crop = req.getCrop();
        BigDecimal n = req.getNitrogen();
        BigDecimal p = req.getPhosphorus();
        BigDecimal k = req.getPotassium();
        BigDecimal ph = req.getSoilPh();

        StringBuilder status = new StringBuilder();
        String recFertilizer = "NPK Complex (19:19:19 Water Soluble)";
        String dosage = "5 g / liter foliar spray or 50 kg / acre basal";
        String timing = "Apply at active vegetative growth and pre-flowering stages.";
        String precautions = "Do not apply during peak midday heat. Avoid mixing directly with alkaline sprays.";

        if (n.doubleValue() < 50) {
            status.append("Severe Nitrogen deficiency detected. ");
            recFertilizer = "Neem Coated Urea (46% N)";
            dosage = "45 kg / acre applied in 2 split top-dressings.";
            timing = "Immediate application at tillering / early vegetative stage.";
        } else if (p.doubleValue() < 30) {
            status.append("Low Phosphorus reserves in root zone. ");
            recFertilizer = "Di-Ammonium Phosphate (DAP 18-46-0)";
            dosage = "50 kg / acre placed near active root zone.";
            timing = "Apply as basal placement during final land prep.";
        } else if (k.doubleValue() < 35) {
            status.append("Potassium deficiency identified. ");
            recFertilizer = "Muriate of Potash (MOP 60% K2O)";
            dosage = "30 kg / acre.";
            timing = "Apply before flowering to enhance grain / fruit filling.";
        } else {
            status.append("Nutrient levels balanced. Sustaining maintenance dose recommended.");
        }

        if (ph.doubleValue() < 6.0) {
            precautions += " Soil is acidic (pH < 6.0). Broadcast agricultural lime (250 kg/acre) 3 weeks before major fertilization.";
        } else if (ph.doubleValue() > 8.0) {
            precautions += " Soil is alkaline (pH > 8.0). Apply agricultural gypsum or composted organic manure to improve nutrient uptake.";
        }

        Farmer farmer = (farmerId != null) ? farmerRepository.findById(farmerId).orElse(null) : null;
        FertilizerRecommendation fr = new FertilizerRecommendation();
        fr.setFarmer(farmer);
        fr.setCrop(crop);
        fr.setSoilType(req.getSoilType() != null ? req.getSoilType() : "Loamy");
        fr.setSoilPh(ph);
        fr.setNitrogen(n);
        fr.setPhosphorus(p);
        fr.setPotassium(k);
        fr.setGrowthStage(req.getGrowthStage() != null ? req.getGrowthStage() : "Vegetative");
        fr.setNutrientStatus(status.toString());
        fr.setRecommendedFertilizer(recFertilizer);
        fr.setApplicationDosage(dosage);
        fr.setApplicationTiming(timing);
        fr.setPrecautions(precautions);
        fertilizerRecommendationRepository.save(fr);

        Map<String, Object> res = new HashMap<>();
        res.put("nutrientStatus", status.toString());
        res.put("recommendedFertilizer", recFertilizer);
        res.put("dosage", dosage);
        res.put("timing", timing);
        res.put("precautions", precautions);
        res.put("savedId", fr.getId());
        return res;
    }
}
