package com.smartagri.controller;

import com.smartagri.entity.*;
import com.smartagri.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FarmerRepository farmerRepository;

    @Autowired
    private ExpertRepository expertRepository;

    @Autowired
    private FarmRepository farmRepository;

    @Autowired
    private CropRepository cropRepository;

    @Autowired
    private CropDiseaseRepository cropDiseaseRepository;

    @Autowired
    private FertilizerRepository fertilizerRepository;

    @Autowired
    private GovernmentSchemeRepository schemeRepository;

    @Autowired
    private MarketPriceRepository marketPriceRepository;

    @Autowired
    private ArticleRepository articleRepository;

    @Autowired
    private DiseasePredictionRepository diseasePredictionRepository;

    @Autowired
    private CropRecommendationRepository cropRecommendationRepository;

    @Autowired
    private ExpertQueryRepository queryRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, Object>> getAdminDashboard() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalFarmers", farmerRepository.count());
        stats.put("totalExperts", expertRepository.count());
        stats.put("totalFarms", farmRepository.count());
        stats.put("totalCrops", cropRepository.count());
        stats.put("totalDiseases", cropDiseaseRepository.count());
        stats.put("totalSchemes", schemeRepository.count());
        stats.put("totalPredictions", diseasePredictionRepository.count());
        stats.put("totalRecommendations", cropRecommendationRepository.count());
        stats.put("pendingQueries", queryRepository.countByStatus("PENDING"));

        // Farmers distribution by district
        Map<String, Integer> districtDist = new HashMap<>();
        farmerRepository.findAll().forEach(f -> {
            String dist = f.getDistrict() != null ? f.getDistrict() : "Other";
            districtDist.put(dist, districtDist.getOrDefault(dist, 0) + 1);
        });
        stats.put("farmersByDistrict", districtDist);

        // Crops distribution
        Map<String, Integer> cropDist = new HashMap<>();
        farmRepository.findAll().forEach(f -> {
            String c = f.getCurrentCrop() != null ? f.getCurrentCrop() : "Unassigned";
            cropDist.put(c, cropDist.getOrDefault(c, 0) + 1);
        });
        stats.put("cropsDistribution", cropDist);

        return ResponseEntity.ok(stats);
    }

    // Manage Users
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    @PutMapping("/users/{id}/toggle-status")
    public ResponseEntity<User> toggleUserStatus(@PathVariable Long id) {
        User u = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        u.setIsActive(!u.getIsActive());
        return ResponseEntity.ok(userRepository.save(u));
    }

    // Manage Schemes
    @PostMapping("/schemes")
    public ResponseEntity<GovernmentScheme> createScheme(@RequestBody GovernmentScheme scheme) {
        return ResponseEntity.ok(schemeRepository.save(scheme));
    }

    @PutMapping("/schemes/{id}")
    public ResponseEntity<GovernmentScheme> updateScheme(@PathVariable Long id, @RequestBody GovernmentScheme scheme) {
        scheme.setId(id);
        return ResponseEntity.ok(schemeRepository.save(scheme));
    }

    @DeleteMapping("/schemes/{id}")
    public ResponseEntity<Map<String, String>> deleteScheme(@PathVariable Long id) {
        schemeRepository.deleteById(id);
        Map<String, String> res = new HashMap<>();
        res.put("message", "Scheme deleted successfully");
        return ResponseEntity.ok(res);
    }

    // Manage Market Prices
    @PostMapping("/market-prices")
    public ResponseEntity<MarketPrice> createMarketPrice(@RequestBody MarketPrice mp) {
        return ResponseEntity.ok(marketPriceRepository.save(mp));
    }

    @DeleteMapping("/market-prices/{id}")
    public ResponseEntity<Map<String, String>> deleteMarketPrice(@PathVariable Long id) {
        marketPriceRepository.deleteById(id);
        Map<String, String> res = new HashMap<>();
        res.put("message", "Market price entry deleted");
        return ResponseEntity.ok(res);
    }

    // Audit Logs
    @GetMapping("/audit-logs")
    public ResponseEntity<List<AuditLog>> getAuditLogs() {
        return ResponseEntity.ok(auditLogRepository.findTop50ByOrderByCreatedAtDesc());
    }

    // Farmers directory
    @GetMapping("/farmers")
    public ResponseEntity<List<Farmer>> getAllFarmers() {
        return ResponseEntity.ok(farmerRepository.findAll());
    }

    // Experts directory
    @GetMapping("/experts")
    public ResponseEntity<List<Expert>> getAllExperts() {
        return ResponseEntity.ok(expertRepository.findAll());
    }

    // Comprehensive Admin Reports
    @GetMapping("/reports")
    public ResponseEntity<Map<String, Object>> getAdminReports(@RequestParam(defaultValue = "all") String type) {
        Map<String, Object> reports = new HashMap<>();
        reports.put("generatedAt", new Date());
        reports.put("totalFarmers", farmerRepository.count());
        reports.put("totalExperts", expertRepository.count());
        reports.put("totalFarms", farmRepository.count());
        reports.put("totalCrops", cropRepository.count());
        reports.put("totalDiseases", cropDiseaseRepository.count());
        reports.put("totalDiseasePredictions", diseasePredictionRepository.count());
        reports.put("totalRecommendations", cropRecommendationRepository.count());
        reports.put("totalMarketEntries", marketPriceRepository.count());
        reports.put("totalQueries", queryRepository.count());
        reports.put("resolvedQueries", queryRepository.countByStatus("RESOLVED"));
        reports.put("pendingQueries", queryRepository.countByStatus("PENDING"));

        // Crops breakdown
        Map<String, Integer> cropCounts = new HashMap<>();
        farmRepository.findAll().forEach(f -> {
            String c = f.getCurrentCrop() != null ? f.getCurrentCrop() : "Unassigned";
            cropCounts.put(c, cropCounts.getOrDefault(c, 0) + 1);
        });
        reports.put("cropDistribution", cropCounts);

        // Disease prediction breakdown
        Map<String, Integer> diseaseCounts = new HashMap<>();
        diseasePredictionRepository.findAll().forEach(dp -> {
            String d = dp.getPredictedDisease() != null ? dp.getPredictedDisease() : "Healthy";
            diseaseCounts.put(d, diseaseCounts.getOrDefault(d, 0) + 1);
        });
        reports.put("diseaseDistribution", diseaseCounts);

        return ResponseEntity.ok(reports);
    }
}

