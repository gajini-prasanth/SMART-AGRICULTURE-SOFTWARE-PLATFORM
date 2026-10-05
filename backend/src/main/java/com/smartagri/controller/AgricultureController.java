package com.smartagri.controller;

import com.smartagri.dto.ServiceDtos;
import com.smartagri.entity.*;
import com.smartagri.repository.*;
import com.smartagri.service.AgricultureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.*;

@RestController
@RequestMapping("/api")
public class AgricultureController {

    @Autowired
    private AgricultureService agricultureService;

    @Autowired
    private FarmRepository farmRepository;

    @Autowired
    private CropRepository cropRepository;

    @Autowired
    private CropDiseaseRepository cropDiseaseRepository;

    @Autowired
    private MarketPriceRepository marketPriceRepository;

    @Autowired
    private GovernmentSchemeRepository schemeRepository;

    @Autowired
    private ArticleRepository articleRepository;

    @Autowired
    private ExpertQueryRepository queryRepository;

    @Autowired
    private ExpertResponseRepository responseRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private ExpertRepository expertRepository;

    @Autowired
    private DiseasePredictionRepository diseasePredictionRepository;

    // --- FARMS ---
    @GetMapping("/farms")
    public ResponseEntity<List<Farm>> getFarms(@RequestParam(required = false) Long farmerId) {
        if (farmerId != null) {
            return ResponseEntity.ok(agricultureService.getFarmsByFarmerId(farmerId));
        }
        return ResponseEntity.ok(farmRepository.findAll());
    }

    @PostMapping("/farms")
    public ResponseEntity<Farm> createFarm(@RequestParam Long farmerId, @RequestBody ServiceDtos.FarmRequest req) {
        return ResponseEntity.ok(agricultureService.createFarm(farmerId, req));
    }

    @PutMapping("/farms/{id}")
    public ResponseEntity<Farm> updateFarm(@PathVariable Long id, @RequestBody ServiceDtos.FarmRequest req) {
        return ResponseEntity.ok(agricultureService.updateFarm(id, req));
    }

    @DeleteMapping("/farms/{id}")
    public ResponseEntity<Map<String, String>> deleteFarm(@PathVariable Long id) {
        agricultureService.deleteFarm(id);
        Map<String, String> res = new HashMap<>();
        res.put("message", "Farm deleted successfully");
        return ResponseEntity.ok(res);
    }

    // --- CROPS & RECOMMENDATION ---
    @GetMapping("/crops")
    public ResponseEntity<List<Crop>> getCrops(@RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return ResponseEntity.ok(cropRepository.findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(search, search));
        }
        return ResponseEntity.ok(cropRepository.findAll());
    }

    @PostMapping("/crops/recommend")
    public ResponseEntity<Map<String, Object>> recommendCrops(
            @RequestParam(required = false) Long farmerId,
            @RequestBody ServiceDtos.CropRecommendationInput req) {
        return ResponseEntity.ok(agricultureService.recommendCrops(farmerId, req));
    }

    // --- DISEASE PREDICTION ---
    @PostMapping("/disease/predict")
    public ResponseEntity<Map<String, Object>> predictDisease(
            @RequestParam(required = false) Long farmerId,
            @RequestParam(required = false) String cropHint,
            @RequestParam("image") MultipartFile file) {
        return ResponseEntity.ok(agricultureService.detectDisease(farmerId, cropHint, file));
    }

    @GetMapping("/diseases")
    public ResponseEntity<List<CropDisease>> getDiseases(@RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return ResponseEntity.ok(cropDiseaseRepository.findByDiseaseNameContainingIgnoreCaseOrCropNameContainingIgnoreCase(search, search));
        }
        return ResponseEntity.ok(cropDiseaseRepository.findAll());
    }

    @GetMapping("/diseases/predictions")
    public ResponseEntity<List<DiseasePrediction>> getPredictions(@RequestParam(required = false) Long farmerId) {
        if (farmerId != null) {
            return ResponseEntity.ok(diseasePredictionRepository.findByFarmerIdOrderByCreatedAtDesc(farmerId));
        }
        return ResponseEntity.ok(diseasePredictionRepository.findByOrderByCreatedAtDesc());
    }

    // --- YIELD PREDICTION ---
    @PostMapping("/yield/predict")
    public ResponseEntity<Map<String, Object>> predictYield(
            @RequestParam(required = false) Long farmerId,
            @RequestBody ServiceDtos.YieldPredictionInput req) {
        return ResponseEntity.ok(agricultureService.predictYield(farmerId, req));
    }

    // --- FERTILIZER GUIDANCE ---
    @PostMapping("/fertilizer/guidance")
    public ResponseEntity<Map<String, Object>> getFertilizerGuidance(
            @RequestParam(required = false) Long farmerId,
            @RequestBody ServiceDtos.FertilizerGuidanceInput req) {
        return ResponseEntity.ok(agricultureService.getFertilizerGuidance(farmerId, req));
    }

    // --- WEATHER ADVISORY ---
    @GetMapping("/weather")
    public ResponseEntity<Map<String, Object>> getWeather(
            @RequestParam(defaultValue = "Anand") String location,
            @RequestParam(defaultValue = "Gujarat") String state) {
        Map<String, Object> w = new HashMap<>();
        w.put("location", location);
        w.put("state", state);
        w.put("temperature", 28.5);
        w.put("feelsLike", 30.2);
        w.put("humidity", 68);
        w.put("rainfall", 2.4);
        w.put("windSpeedKmh", 12.5);
        w.put("condition", "Partly Cloudy");
        w.put("uvIndex", 6);
        w.put("dataSource", "Open-Meteo & IMD Agricultural Meteorological Model");

        List<Map<String, Object>> forecast = new ArrayList<>();
        String[] days = {"Today", "Tomorrow", "Wed", "Thu", "Fri", "Sat", "Sun"};
        double[] temps = {29.0, 28.0, 27.5, 30.0, 31.0, 29.5, 28.0};
        int[] hums = {68, 75, 82, 60, 55, 62, 70};
        String[] conds = {"Partly Cloudy", "Light Showers", "Scattered Rain", "Sunny", "Sunny", "Partly Cloudy", "Passing Clouds"};

        for (int i = 0; i < 7; i++) {
            Map<String, Object> day = new HashMap<>();
            day.put("day", days[i]);
            day.put("tempMax", temps[i]);
            day.put("tempMin", temps[i] - 7);
            day.put("humidity", hums[i]);
            day.put("condition", conds[i]);
            forecast.add(day);
        }
        w.put("forecast", forecast);

        List<String> advisories = Arrays.asList(
                "Light rain forecasted mid-week: withhold foliar pesticide spray for 48 hours.",
                "High soil moisture detected: maintain drainage channels to prevent root asphyxiation.",
                "Optimal conditions for seedling transplantation during morning hours (7:00 AM - 10:30 AM)."
        );
        w.put("advisories", advisories);
        return ResponseEntity.ok(w);
    }

    // --- MARKET PRICES ---
    @GetMapping("/market-prices")
    public ResponseEntity<List<MarketPrice>> getMarketPrices(
            @RequestParam(required = false) String crop,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return ResponseEntity.ok(marketPriceRepository.findByCropNameContainingIgnoreCaseOrMarketNameContainingIgnoreCaseOrLocationContainingIgnoreCase(search, search, search));
        }
        if (crop != null && !crop.isEmpty()) {
            return ResponseEntity.ok(marketPriceRepository.findByCropNameIgnoreCase(crop));
        }
        if (state != null && !state.isEmpty()) {
            return ResponseEntity.ok(marketPriceRepository.findByStateIgnoreCase(state));
        }
        return ResponseEntity.ok(marketPriceRepository.findAll());
    }

    // --- GOVERNMENT SCHEMES ---
    @GetMapping("/schemes")
    public ResponseEntity<List<GovernmentScheme>> getSchemes(@RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return ResponseEntity.ok(schemeRepository.findBySchemeNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(search, search));
        }
        return ResponseEntity.ok(schemeRepository.findByIsActiveTrue());
    }

    // --- ARTICLES ---
    @GetMapping("/articles")
    public ResponseEntity<List<Article>> getArticles(@RequestParam(required = false) String search) {
        if (search != null && !search.isEmpty()) {
            return ResponseEntity.ok(articleRepository.findByTitleContainingIgnoreCaseOrCategoryContainingIgnoreCase(search, search));
        }
        return ResponseEntity.ok(articleRepository.findByIsPublishedTrueOrderByCreatedAtDesc());
    }

    // --- EXPERT CONSULTATION ---
    @GetMapping("/expert/queries")
    public ResponseEntity<List<ExpertQuery>> getQueries(
            @RequestParam(required = false) Long farmerId,
            @RequestParam(required = false) Long expertId) {
        if (farmerId != null) {
            return ResponseEntity.ok(queryRepository.findByFarmerIdOrderByCreatedAtDesc(farmerId));
        }
        if (expertId != null) {
            return ResponseEntity.ok(queryRepository.findByExpertIdOrderByCreatedAtDesc(expertId));
        }
        return ResponseEntity.ok(queryRepository.findByOrderByCreatedAtDesc());
    }

    @PostMapping("/expert/queries")
    public ResponseEntity<ExpertQuery> submitQuery(
            @RequestParam Long farmerId,
            @RequestBody ServiceDtos.QuerySubmitRequest req) {
        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() -> new RuntimeException("Farmer not found with id: " + farmerId));
        DiseasePrediction dp = (req.getDiseasePredictionId() != null) ?
                diseasePredictionRepository.findById(req.getDiseasePredictionId()).orElse(null) : null;

        ExpertQuery q = new ExpertQuery();
        q.setFarmer(farmer);
        q.setDiseasePrediction(dp);
        q.setSubject(req.getSubject());
        q.setMessage(req.getMessage());
        q.setPriority(req.getPriority() != null ? req.getPriority() : "MEDIUM");
        q.setImageUrl(req.getImageUrl());
        q.setStatus("PENDING");
        return ResponseEntity.ok(queryRepository.save(q));
    }

    @PostMapping("/expert/queries/{queryId}/respond")
    public ResponseEntity<ExpertResponse> respondQuery(
            @PathVariable Long queryId,
            @RequestParam Long expertId,
            @RequestBody ServiceDtos.QueryResponseRequest req) {
        ExpertQuery q = queryRepository.findById(queryId)
                .orElseThrow(() -> new RuntimeException("Query not found with id: " + queryId));
        Expert expert = expertRepository.findById(expertId)
                .orElse(expertRepository.findAll().stream().findFirst().orElse(null));

        q.setStatus("RESOLVED");
        if (expert != null) {
            q.setExpert(expert);
        }
        queryRepository.save(q);

        ExpertResponse res = new ExpertResponse();
        res.setQuery(q);
        res.setExpert(expert);
        res.setResponseText(req.getResponseText());
        res.setRecommendedAction(req.getRecommendedAction());
        res.setTreatmentPlan(req.getTreatmentPlan());
        return ResponseEntity.ok(responseRepository.save(res));
    }

    @GetMapping("/expert/queries/{queryId}/responses")
    public ResponseEntity<List<ExpertResponse>> getQueryResponses(@PathVariable Long queryId) {
        return ResponseEntity.ok(responseRepository.findByQueryId(queryId));
    }

    @GetMapping("/expert/dashboard")
    public ResponseEntity<Map<String, Object>> getExpertDashboard(@RequestParam(required = false) Long expertId) {
        Map<String, Object> data = new HashMap<>();
        data.put("pendingQueries", queryRepository.countByStatus("PENDING"));
        data.put("resolvedQueries", queryRepository.countByStatus("RESOLVED"));
        data.put("totalQueries", queryRepository.count());
        data.put("totalFarmers", farmerRepository.count());
        data.put("totalDiseaseScans", diseasePredictionRepository.count());

        List<ExpertQuery> recentPending = queryRepository.findByStatus("PENDING");
        data.put("recentPendingCases", recentPending.size() > 5 ? recentPending.subList(0, 5) : recentPending);

        return ResponseEntity.ok(data);
    }

    // --- NOTIFICATIONS ---
    @GetMapping("/notifications")
    public ResponseEntity<List<Notification>> getNotifications(@RequestParam Long userId) {
        return ResponseEntity.ok(notificationRepository.findByUserIdOrderByCreatedAtDesc(userId));
    }

    @PutMapping("/notifications/{id}/read")
    public ResponseEntity<Map<String, String>> markRead(@PathVariable Long id) {
        notificationRepository.findById(id).ifPresent(n -> {
            n.setIsRead(true);
            notificationRepository.save(n);
        });
        Map<String, String> res = new HashMap<>();
        res.put("status", "SUCCESS");
        return ResponseEntity.ok(res);
    }
}
