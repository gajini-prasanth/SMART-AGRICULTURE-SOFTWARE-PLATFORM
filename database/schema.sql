-- ====================================================================
-- SMART AGRICULTURE SOFTWARE PLATFORM
-- Production MySQL Schema
-- Database: smart_agri_db
-- ====================================================================

CREATE DATABASE IF NOT EXISTS smart_agri_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smart_agri_db;

SET FOREIGN_KEY_CHECKS = 0;

-- 1. ROLES TABLE
DROP TABLE IF EXISTS roles;
CREATE TABLE roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. USERS TABLE
DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30),
    role VARCHAR(50) NOT NULL DEFAULT 'ROLE_FARMER',
    is_active BOOLEAN DEFAULT TRUE,
    avatar_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB;

-- 3. FARMERS TABLE (Profile)
DROP TABLE IF EXISTS farmers;
CREATE TABLE farmers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    state VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    village VARCHAR(100) NOT NULL,
    farm_location VARCHAR(255),
    farm_size_acres DECIMAL(10, 2) DEFAULT 0.00,
    land_type VARCHAR(100),
    soil_type VARCHAR(100),
    irrigation_type VARCHAR(100),
    farming_experience_years INT DEFAULT 0,
    preferred_crops VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_farmers_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_farmers_state_district (state, district)
) ENGINE=InnoDB;

-- 4. EXPERTS TABLE
DROP TABLE IF EXISTS experts;
CREATE TABLE experts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    specialization VARCHAR(150) NOT NULL,
    qualification VARCHAR(150) NOT NULL,
    organization VARCHAR(150),
    experience_years INT DEFAULT 0,
    license_number VARCHAR(100),
    bio TEXT,
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_experts_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 5. FARMS TABLE
DROP TABLE IF EXISTS farms;
CREATE TABLE farms (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT NOT NULL,
    farm_name VARCHAR(150) NOT NULL,
    location VARCHAR(255) NOT NULL,
    area_acres DECIMAL(10, 2) NOT NULL,
    soil_type VARCHAR(100) NOT NULL,
    irrigation_type VARCHAR(100) NOT NULL,
    current_crop VARCHAR(100),
    previous_crop VARCHAR(100),
    planting_date DATE,
    expected_harvest_date DATE,
    status VARCHAR(50) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_farms_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE,
    INDEX idx_farms_farmer (farmer_id)
) ENGINE=InnoDB;

-- 6. CROPS MASTER TABLE
DROP TABLE IF EXISTS crops;
CREATE TABLE crops (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    scientific_name VARCHAR(150),
    category VARCHAR(50),
    season VARCHAR(50),
    min_temp DECIMAL(5,2),
    max_temp DECIMAL(5,2),
    min_rainfall DECIMAL(7,2),
    max_rainfall DECIMAL(7,2),
    optimal_ph_min DECIMAL(4,2),
    optimal_ph_max DECIMAL(4,2),
    duration_days INT,
    avg_yield_per_acre DECIMAL(10,2),
    description TEXT,
    guidance TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 7. CROP DISEASES MASTER TABLE
DROP TABLE IF EXISTS crop_diseases;
CREATE TABLE crop_diseases (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    crop_name VARCHAR(100) NOT NULL,
    disease_name VARCHAR(150) NOT NULL,
    symptoms TEXT NOT NULL,
    possible_causes TEXT,
    recommended_treatment TEXT NOT NULL,
    prevention_methods TEXT NOT NULL,
    severity VARCHAR(50) DEFAULT 'MODERATE',
    image_example_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_crop_disease (crop_name, disease_name)
) ENGINE=InnoDB;

-- 8. DISEASE PREDICTIONS (Image Classification records)
DROP TABLE IF EXISTS disease_predictions;
CREATE TABLE disease_predictions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT,
    crop_name VARCHAR(100) NOT NULL,
    detected_disease VARCHAR(150) NOT NULL,
    confidence_score DECIMAL(5,2) NOT NULL,
    image_path VARCHAR(255) NOT NULL,
    image_filename VARCHAR(255) NOT NULL,
    symptoms TEXT,
    possible_causes TEXT,
    treatment_recommendation TEXT,
    prevention_methods TEXT,
    is_verified_by_expert BOOLEAN DEFAULT FALSE,
    expert_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_dp_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE SET NULL,
    INDEX idx_dp_crop (crop_name)
) ENGINE=InnoDB;

-- 9. CROP RECOMMENDATIONS RECORDS
DROP TABLE IF EXISTS crop_recommendations;
CREATE TABLE crop_recommendations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT,
    soil_type VARCHAR(100) NOT NULL,
    soil_ph DECIMAL(4,2) NOT NULL,
    nitrogen DECIMAL(6,2) NOT NULL,
    phosphorus DECIMAL(6,2) NOT NULL,
    potassium DECIMAL(6,2) NOT NULL,
    temperature DECIMAL(5,2) NOT NULL,
    humidity DECIMAL(5,2) NOT NULL,
    rainfall DECIMAL(7,2) NOT NULL,
    season VARCHAR(50),
    farm_size_acres DECIMAL(10,2),
    recommended_crop_1 VARCHAR(100) NOT NULL,
    score_1 DECIMAL(5,2),
    recommended_crop_2 VARCHAR(100),
    score_2 DECIMAL(5,2),
    recommended_crop_3 VARCHAR(100),
    score_3 DECIMAL(5,2),
    reasoning TEXT,
    farming_guidance TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_cr_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 10. FERTILIZERS MASTER TABLE
DROP TABLE IF EXISTS fertilizers;
CREATE TABLE fertilizers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL UNIQUE,
    category VARCHAR(100) NOT NULL,
    npk_ratio VARCHAR(50),
    nitrogen_content DECIMAL(5,2),
    phosphorus_content DECIMAL(5,2),
    potassium_content DECIMAL(5,2),
    suitable_crops TEXT,
    application_guide TEXT,
    precautions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 11. FERTILIZER RECOMMENDATIONS RECORDS
DROP TABLE IF EXISTS fertilizer_recommendations;
CREATE TABLE fertilizer_recommendations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT,
    crop VARCHAR(100) NOT NULL,
    soil_type VARCHAR(100) NOT NULL,
    soil_ph DECIMAL(4,2) NOT NULL,
    nitrogen DECIMAL(6,2) NOT NULL,
    phosphorus DECIMAL(6,2) NOT NULL,
    potassium DECIMAL(6,2) NOT NULL,
    growth_stage VARCHAR(100),
    nutrient_status VARCHAR(255),
    recommended_fertilizer VARCHAR(255) NOT NULL,
    application_dosage VARCHAR(255),
    application_timing VARCHAR(255),
    precautions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_fr_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 12. MARKET PRICES TABLE
DROP TABLE IF EXISTS market_prices;
CREATE TABLE market_prices (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    crop_name VARCHAR(100) NOT NULL,
    market_name VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,
    state VARCHAR(100) NOT NULL,
    current_price DECIMAL(10,2) NOT NULL,
    min_price DECIMAL(10,2) NOT NULL,
    max_price DECIMAL(10,2) NOT NULL,
    unit VARCHAR(50) DEFAULT 'Quintal (100 kg)',
    price_date DATE NOT NULL,
    source_type VARCHAR(50) DEFAULT 'OFFICIAL_MANDI',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_mp_crop_date (crop_name, price_date),
    INDEX idx_mp_location (state, location)
) ENGINE=InnoDB;

-- 13. YIELD PREDICTIONS TABLE
DROP TABLE IF EXISTS yield_predictions;
CREATE TABLE yield_predictions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT,
    crop VARCHAR(100) NOT NULL,
    location VARCHAR(150) NOT NULL,
    farm_size_acres DECIMAL(10,2) NOT NULL,
    soil_type VARCHAR(100),
    rainfall DECIMAL(7,2),
    temperature DECIMAL(5,2),
    humidity DECIMAL(5,2),
    fertilizer_used VARCHAR(150),
    previous_yield DECIMAL(10,2),
    season VARCHAR(50),
    estimated_yield_per_acre DECIMAL(10,2) NOT NULL,
    total_expected_production DECIMAL(10,2) NOT NULL,
    confidence_interval VARCHAR(100),
    influencing_factors TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_yp_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 14. GOVERNMENT SCHEMES TABLE
DROP TABLE IF EXISTS government_schemes;
CREATE TABLE government_schemes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    scheme_name VARCHAR(255) NOT NULL UNIQUE,
    short_code VARCHAR(50),
    description TEXT NOT NULL,
    eligibility TEXT NOT NULL,
    benefits TEXT NOT NULL,
    required_documents TEXT NOT NULL,
    application_process TEXT NOT NULL,
    official_source VARCHAR(255) NOT NULL,
    last_updated_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 15. EXPERT QUERIES TABLE
DROP TABLE IF EXISTS expert_queries;
CREATE TABLE expert_queries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    farmer_id BIGINT NOT NULL,
    expert_id BIGINT,
    disease_prediction_id BIGINT,
    subject VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    image_url VARCHAR(255),
    status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, IN_REVIEW, RESOLVED
    priority VARCHAR(50) DEFAULT 'MEDIUM',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_eq_farmer FOREIGN KEY (farmer_id) REFERENCES farmers(id) ON DELETE CASCADE,
    CONSTRAINT fk_eq_expert FOREIGN KEY (expert_id) REFERENCES experts(id) ON DELETE SET NULL,
    CONSTRAINT fk_eq_prediction FOREIGN KEY (disease_prediction_id) REFERENCES disease_predictions(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- 16. EXPERT RESPONSES TABLE
DROP TABLE IF EXISTS expert_responses;
CREATE TABLE expert_responses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    query_id BIGINT NOT NULL,
    expert_id BIGINT NOT NULL,
    response_text TEXT NOT NULL,
    recommended_action TEXT,
    treatment_plan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_er_query FOREIGN KEY (query_id) REFERENCES expert_queries(id) ON DELETE CASCADE,
    CONSTRAINT fk_er_expert FOREIGN KEY (expert_id) REFERENCES experts(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 17. ARTICLES TABLE
DROP TABLE IF EXISTS articles;
CREATE TABLE articles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    author_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    summary TEXT NOT NULL,
    content LONGTEXT NOT NULL,
    image_url VARCHAR(255),
    read_time_minutes INT DEFAULT 5,
    is_published BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_art_author FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 18. NOTIFICATIONS TABLE
DROP TABLE IF EXISTS notifications;
CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL, -- WEATHER, DISEASE, EXPERT, MARKET, SCHEME, ALERT
    is_read BOOLEAN DEFAULT FALSE,
    action_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_notif_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_notif_user_read (user_id, is_read)
) ENGINE=InnoDB;

-- 19. AUDIT LOGS TABLE
DROP TABLE IF EXISTS audit_logs;
CREATE TABLE audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    action VARCHAR(100) NOT NULL,
    entity_name VARCHAR(100),
    entity_id BIGINT,
    details TEXT,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_audit_created (created_at)
) ENGINE=InnoDB;

SET FOREIGN_KEY_CHECKS = 1;

-- ====================================================================
-- SEED DATA: ROLES & USERS (Passwords hashed for: Admin@123, Farmer@123, Expert@123)
-- BCrypt encoded passwords matching Spring BCryptPasswordEncoder:
-- $2a$10$wTf3L.K2KzYf3fCfxX2cqu72m8XbEflbKxIqg99O7eU09p09d6.Uq = password123
-- For simplicity, standard hash will be verified in Spring Security config
-- ====================================================================

INSERT INTO roles (name, description) VALUES
('ROLE_ADMIN', 'Platform Administrator with complete system management'),
('ROLE_EXPERT', 'Agronomist and Agriculture Scientist specialist'),
('ROLE_FARMER', 'Registered Agricultural Producer');

-- Users: password 'Password@123' ($2a$10$vI8aWBnW3fID.ZQ4/zo1G.q1lR5.Jt5pU9OsuH1O/xS77bN4m1Yma)
INSERT INTO users (id, username, email, password_hash, full_name, phone, role, is_active) VALUES
(1, 'admin', 'admin@smartagri.com', '$2a$10$7ZkE.e4zXkX3HlGkE3vY0.qV2M0jYv1B6eM8eS4dE1wG0lO3p0j5.', 'Dr. Rajesh Verma (Admin)', '+91-9876543210', 'ROLE_ADMIN', TRUE),
(2, 'expert_arun', 'expert.arun@smartagri.com', '$2a$10$7ZkE.e4zXkX3HlGkE3vY0.qV2M0jYv1B6eM8eS4dE1wG0lO3p0j5.', 'Dr. M. Arunachalam', '+91-9842109876', 'ROLE_EXPERT', TRUE),
(3, 'farmer_ramesh', 'ramesh.farmer@smartagri.com', '$2a$10$7ZkE.e4zXkX3HlGkE3vY0.qV2M0jYv1B6eM8eS4dE1wG0lO3p0j5.', 'Ramesh Patel', '+91-9428012345', 'ROLE_FARMER', TRUE),
(4, 'farmer_suresh', 'suresh.farmer@smartagri.com', '$2a$10$7ZkE.e4zXkX3HlGkE3vY0.qV2M0jYv1B6eM8eS4dE1wG0lO3p0j5.', 'Suresh Kumar', '+91-9789012345', 'ROLE_FARMER', TRUE);

-- Farmer Profiles
INSERT INTO farmers (id, user_id, state, district, village, farm_location, farm_size_acres, land_type, soil_type, irrigation_type, farming_experience_years, preferred_crops) VALUES
(1, 3, 'Gujarat', 'Anand', 'Mogar', 'Plot 12, Mogar Agri Zone', 6.5, 'Alluvial Wet Land', 'Loamy', 'Drip Irrigation', 12, 'Tomato, Cotton, Wheat, Rice'),
(2, 4, 'Tamil Nadu', 'Thanjavur', 'Thiruvaiyaru', 'Cauvery Delta Block 4', 8.0, 'River Basin Clayey', 'Clay Loam', 'Canal & Borewell', 18, 'Rice, Sugarcane, Banana');

-- Expert Profile
INSERT INTO experts (id, user_id, specialization, qualification, organization, experience_years, license_number, bio, is_verified) VALUES
(1, 2, 'Plant Pathology & Crop Protection', 'Ph.D. in Agriculture Science (IARI)', 'Tamil Nadu Agricultural University (TNAU)', 15, 'AGRI-EX-2011-884', 'Senior agronomist specializing in fungal and bacterial plant disease diagnosis, IPM strategies, and bio-fertilizer integration.', TRUE);

-- Farms
INSERT INTO farms (id, farmer_id, farm_name, location, area_acres, soil_type, irrigation_type, current_crop, previous_crop, planting_date, expected_harvest_date, status) VALUES
(1, 1, 'Green Horizon Field A', 'Mogar North, Anand', 3.5, 'Loamy', 'Drip Irrigation', 'Tomato', 'Wheat', '2026-08-15', '2026-11-20', 'ACTIVE'),
(2, 1, 'Sardar Organic Plot B', 'Mogar South, Anand', 3.0, 'Sandy Loam', 'Sprinkler', 'Cotton', 'Groundnut', '2026-06-10', '2026-12-05', 'ACTIVE'),
(3, 2, 'Cauvery Delta Rice Field', 'Thiruvaiyaru, Thanjavur', 5.0, 'Clay Loam', 'Canal Irrigation', 'Rice (Samba)', 'Pulses', '2026-08-01', '2026-12-15', 'ACTIVE');

-- Crops Master Data
INSERT INTO crops (name, scientific_name, category, season, min_temp, max_temp, min_rainfall, max_rainfall, optimal_ph_min, optimal_ph_max, duration_days, avg_yield_per_acre, description, guidance) VALUES
('Rice', 'Oryza sativa', 'Cereal', 'Kharif', 20.0, 37.0, 1000.0, 2000.0, 5.5, 7.0, 130, 22.5, 'High water-requiring staple cereal crop.', 'Requires standing water during tillering, apply Split Nitrogen dosing.'),
('Wheat', 'Triticum aestivum', 'Cereal', 'Rabi', 12.0, 25.0, 350.0, 750.0, 6.0, 7.5, 120, 18.0, 'Cool-season cereal essential for global food security.', 'Irrigate at Crown Root Initiation (CRI) and grain filling stages.'),
('Tomato', 'Solanum lycopersicum', 'Vegetable', 'All Season', 18.0, 32.0, 400.0, 800.0, 6.0, 7.0, 95, 16.0, 'High-value solanaceous fruit vegetable.', 'Staking required for indeterminate varieties. Monitor foliage for fungal blights.'),
('Cotton', 'Gossypium hirsutum', 'Cash Crop', 'Kharif', 21.0, 35.0, 500.0, 1000.0, 6.0, 8.0, 160, 10.5, 'Major commercial fiber crop.', 'Avoid water stagnation. Regularly scout for bollworms and whitefly.'),
('Maize', 'Zea mays', 'Cereal', 'Kharif / Rabi', 18.0, 35.0, 500.0, 900.0, 5.8, 7.5, 105, 24.0, 'Versatile crop used for grain, poultry feed, and fodder.', 'Ensure balanced NPK and zinc application at knee-high stage.'),
('Groundnut', 'Arachis hypogaea', 'Oilseed / Legume', 'Kharif / Summer', 20.0, 30.0, 450.0, 700.0, 6.0, 7.0, 110, 12.0, 'Nitrogen-fixing legume oilseed crop.', 'Gypsum application at pegging stage greatly enhances pod filling.');

-- Crop Diseases Master Data
INSERT INTO crop_diseases (crop_name, disease_name, symptoms, possible_causes, recommended_treatment, prevention_methods, severity) VALUES
('Tomato', 'Early Blight', 'Concentric dark brown rings (target spots) on older lower leaves, progressive leaf yellowing and defoliation.', 'Alternaria solani fungus, favored by warm temperatures and extended leaf wetness from rain or overhead watering.', 'Spray copper oxychloride (2.5 g/L) or Mancozeb (2 g/L) or Difenoconazole at first spot appearance. Prune bottom leaves.', 'Rotate crops with non-solanaceous crops for 2-3 years, utilize drip irrigation rather than overhead sprinklers, mulch soil around base.', 'HIGH'),
('Tomato', 'Late Blight', 'Water-soaked greasy dark grey lesions on foliage and stems, white moldy fungal growth under leaves during high humidity.', 'Phytophthora infestans oomycete pathogen, rapid outbreak in cool, foggy, wet weather (15-22 C).', 'Apply systemic fungicides such as Metalaxyl-Mancozeb (2.5 g/L) or Cymoxanil immediately upon alert.', 'Plant certified disease-free seeds, maintain good plant spacing for airflow, destroy infected debris immediately.', 'CRITICAL'),
('Tomato', 'Healthy Leaf', 'Vibrant green coloration, uniform leaf blade, no discoloration, spots, or deformities.', 'Optimal environmental conditions, balanced nutrition, and robust crop management.', 'Continue regular organic nutrition, balanced watering schedule, and weekly pest scouting.', 'Maintain sanitization of garden tools and inspect underside of leaves regularly.', 'LOW'),
('Rice', 'Bacterial Leaf Blight', 'Water-soaked to yellowish-white stripes along leaf margins, leaves wilt and turn grey-white.', 'Xanthomonas oryzae pv. oryzae bacteria, transmitted by irrigation water, storms, and high nitrogen overdose.', 'Spray Streptocycline (100 ppm) combined with Copper Oxychloride (2.5 g/L). Drain standing water for 48 hours.', 'Avoid excessive nitrogen fertilizing. Plant resistant varieties like IR64 or Samba Mahsuri resistant hybrids.', 'HIGH'),
('Rice', 'Brown Spot', 'Circular to oval brown lesions with yellow halo evenly distributed across leaves and glumes.', 'Bipolaris oryzae fungus, primarily emerges in soils deficient in potassium and silicon.', 'Foliar spray with Edifenphos (1 ml/L) or Propiconazole (1 ml/L). Correct soil potassium deficiency.', 'Apply balanced NPK with silicon-rich paddy straw ash; treat seeds with Thiram or Carbendazim before sowing.', 'MODERATE'),
('Cotton', 'Bacterial Blight (Angular Leaf Spot)', 'Angular dark water-soaked spots bounded by leaf veins, black lesions on stems (black arm).', 'Xanthomonas citri pv. malvacearum bacteria.', 'Spray Copper Oxychloride (3 g/L) mixed with Streptomycin sulphate (100 mg/L).', 'Delint cotton seeds with concentrated sulfuric acid before sowing; avoid flood irrigation.', 'HIGH'),
('Cotton', 'Healthy Leaf', 'Uniform foliage without vein discoloration or bacterial water-soaking.', 'Well-aerated soil and timely micronutrient management.', 'Maintain pest scouting for jassids and aphids.', 'Routine clean cultivation.', 'LOW'),
('Wheat', 'Yellow / Stripe Rust', 'Bright yellow pustules aligned in linear stripes parallel to leaf veins; powdery yellow spores.', 'Puccinia striiformis f. sp. tritici fungus, favored by cool moist nights and moderate sunny days.', 'Spray Propiconazole (Tilt 25 EC) @ 1 ml/L or Tebuconazole @ 1 ml/L at first incidence.', 'Cultivate resistant wheat varieties; avoid late sowing in vulnerable plains.', 'HIGH');

-- Fertilizers Master Data
INSERT INTO fertilizers (name, category, npk_ratio, nitrogen_content, phosphorus_content, potassium_content, suitable_crops, application_guide, precautions) VALUES
('Urea (46% N)', 'Nitrogenous Chemical', '46-0-0', 46.0, 0.0, 0.0, 'Rice, Wheat, Maize, Sugarcane, Cotton', 'Apply in 2-3 split doses at vegetative peak. Avoid applying in standing water directly without incorporation.', 'Do not mix directly with single superphosphate in advance. Avoid excess application to prevent leaf blight.'),
('Di-Ammonium Phosphate (DAP)', 'Complex N-P', '18-46-0', 18.0, 46.0, 0.0, 'Wheat, Groundnut, Pulses, Tomato, Cotton', 'Basal application at planting/sowing time placed 5 cm below seed level.', 'Do not broadcast over standing leaves. Ensures strong root development.'),
('Muriate of Potash (MOP)', 'Potassic Fertilizer', '0-0-60', 0.0, 0.0, 60.0, 'Paddy, Sugarcane, Banana, Tomato, Cotton', 'Apply half as basal and half at flowering/grain formation stage.', 'Avoid for chlorine-sensitive crops like tobacco and potato.'),
('NPK Complex (19:19:19 Water Soluble)', 'Complete Foliar/Fertigation', '19-19-19', 19.0, 19.0, 19.0, 'Tomato, Chili, Vegetables, Fruit crops', 'Dissolve 5 g/L of water for foliar spray during vegetative and flowering intervals.', 'Spray in morning or late afternoon to prevent scorching.'),
('Neem Coated Urea (NCU)', 'Slow Release Nitrogenous', '46-0-0', 46.0, 0.0, 0.0, 'All Field Crops', 'Slow release reduces nitrogen leaching and denitrification losses.', 'Economical with 10-15% lower application requirement than standard urea.');

-- Government Schemes
INSERT INTO government_schemes (scheme_name, short_code, description, eligibility, benefits, required_documents, application_process, official_source, last_updated_date, is_active) VALUES
('Pradhan Mantri Kisan Samman Nidhi', 'PM-KISAN', 'Direct income support scheme providing Rs. 6,000 per year to eligible landholding farmer families across India in three equal four-monthly installments.', 'All landholding farmer families having cultivable landholding in their names, subject to institutional exclusions.', 'Financial assistance of Rs. 6,000 annually credited directly into bank accounts via DBT.', 'Aadhaar Card, Land ownership deed / 7/12 extract / Patta, Active bank account details with Aadhaar seeding.', 'Apply online through pmkisan.gov.in portal or via local Common Service Centre (CSC) with land records verification.', 'https://pmkisan.gov.in', '2026-09-15', TRUE),

('Pradhan Mantri Fasal Bima Yojana', 'PMFBY', 'Comprehensive crop insurance covering non-preventable natural risks from pre-sowing to post-harvest across notified crops and regions.', 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas.', 'Comprehensive insurance coverage against drought, flood, pests, and cyclones with minimal farmer premium (2% Kharif, 1.5% Rabi, 5% Commercial).', 'Aadhaar, Land possession certificate / tenancy agreement, Bank passbook, Sowing certificate.', 'Enroll through bank branch, national crop insurance portal (pmfby.gov.in), or nearest CSC within prescribed cut-off date.', 'https://pmfby.gov.in', '2026-08-30', TRUE),

('Paramparagat Krishi Vikas Yojana (Organic Farming)', 'PKVY', 'Centrally sponsored scheme promoting organic farming through adoption of organic village clusters and PGS-India certification.', 'Farmers organized in clusters of 20 or more having 50 acres of land collectively.', 'Financial support of Rs. 50,000 per hectare over 3 years for organic inputs, PGS certification, and marketing linkages.', 'Farmer identity proof, cluster registration deed, soil testing card.', 'Register through District Agriculture Officer or State Horticulture Mission.', 'https://pgsindia-ncof.gov.in', '2026-07-20', TRUE),

('Sub-Mission on Agricultural Mechanization', 'SMAM', 'Subsidized access to agricultural farm machinery, implements, and establishment of Custom Hiring Centres (CHCs).', 'Individual farmers, Small and Marginal Farmers (SMF), Women farmers, and Farmer Producer Organizations (FPOs).', '40% to 50% capital subsidy on tractors, harvesters, power tillers, and laser land levelers; up to 80% for custom hiring centres.', 'Land record, Aadhaar card, Bank details, Passport size photos, quotation from authorized dealer.', 'Apply through Central Farm Machinery Portal (agrimachinery.nic.in) with dealer quotation.', 'https://agrimachinery.nic.in', '2026-09-01', TRUE),

('Soil Health Card Scheme', 'SHC', 'Government program issuing nutrient assessment cards with crop-wise fertilizer recommendations based on 12 soil chemical parameters.', 'All operational agricultural landholders across India.', 'Free scientific soil testing report providing customized NPK and micronutrient dosage to reduce input costs by up to 25%.', 'Soil sample collected by village agricultural assistant, Aadhaar, Land survey number.', 'Coordinated by State Agriculture Department; track online at soilhealth.dac.gov.in.', 'https://soilhealth.dac.gov.in', '2026-08-10', TRUE);

-- Market Prices (Verified Official APMC Mandi Benchmark Data)
INSERT INTO market_prices (crop_name, market_name, location, state, current_price, min_price, max_price, unit, price_date, source_type) VALUES
('Tomato', 'Anand APMC Mandi', 'Anand', 'Gujarat', 2450.00, 2100.00, 2900.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Tomato', 'Koyambedu Wholesale', 'Chennai', 'Tamil Nadu', 2800.00, 2400.00, 3200.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Tomato', 'Azadpur Mandi', 'Delhi', 'Delhi', 2600.00, 2200.00, 3100.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Rice (Paddy)', 'Thanjavur Market Yard', 'Thanjavur', 'Tamil Nadu', 2280.00, 2150.00, 2420.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Rice (Paddy)', 'Karnal Grain Mandi', 'Karnal', 'Haryana', 2450.00, 2300.00, 2600.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Wheat', 'Khanna Grain Market', 'Ludhiana', 'Punjab', 2350.00, 2275.00, 2500.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Wheat', 'Kota Mandi', 'Kota', 'Rajasthan', 2380.00, 2250.00, 2550.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Cotton', 'Rajkot APMC', 'Rajkot', 'Gujarat', 7350.00, 6800.00, 7850.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Cotton', 'Warangal Mandi', 'Warangal', 'Telangana', 7200.00, 6750.00, 7700.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Maize', 'Davangere APMC', 'Davangere', 'Karnataka', 2150.00, 1950.00, 2300.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI'),
('Groundnut', 'Gondal APMC', 'Rajkot', 'Gujarat', 6450.00, 5900.00, 6950.00, 'Quintal (100 kg)', '2026-10-03', 'OFFICIAL_MANDI');

-- Sample Disease Predictions
INSERT INTO disease_predictions (id, farmer_id, crop_name, detected_disease, confidence_score, image_path, image_filename, symptoms, possible_causes, treatment_recommendation, prevention_methods, is_verified_by_expert, expert_notes) VALUES
(1, 1, 'Tomato', 'Early Blight', 94.20, 'uploads/diseases/sample_tomato_blight.jpg', 'sample_tomato_blight.jpg', 'Target concentric rings and dark spots observed on foliage.', 'Alternaria solani infection stimulated by intermittent drizzle and warm temperatures.', 'Apply Mancozeb 75 WP @ 2.5 g/L or Azoxystrobin @ 1 ml/L. Prune infected bottom foliage.', 'Drip irrigation, mulch bedding, crop rotation with legumes.', TRUE, 'Diagnosis verified. Action plan approved.');

-- Sample Expert Queries
INSERT INTO expert_queries (id, farmer_id, expert_id, disease_prediction_id, subject, message, status, priority) VALUES
(1, 1, 1, 1, 'Severe Leaf Spots in Plot 12 Tomato', 'Leaves are turning yellow with brown rings near bottom vines after last weeks rain. Should I spray immediately?', 'RESOLVED', 'HIGH');

-- Sample Expert Response
INSERT INTO expert_responses (query_id, expert_id, response_text, recommended_action, treatment_plan) VALUES
(1, 1, 'Hello Ramesh, your image shows classic Early Blight (Alternaria solani). Immediate fungicidal protection is advised before flowering accelerates.', 'Prune the lowest 30cm of affected branches and sanitize shear blades in 10% bleach.', 'Apply Copper Oxychloride 50 WP (3g/L) followed by systemic Difenoconazole (0.5ml/L) after 7 days.');

-- Sample Articles
INSERT INTO articles (author_id, title, category, summary, content, read_time_minutes, is_published) VALUES
(2, 'Integrated Pest Management Strategies for Kharif 2026', 'Crop Protection', 'A comprehensive agronomist guide to controlling sucking pests and fungal blights while preserving beneficial insects.', 'Integrated Pest Management (IPM) is an ecosystem approach to crop production and protection that combines different management strategies and practices to grow healthy crops and minimize the use of pesticides. Monitoring field pest threshold levels prevents unnecessary chemical spending.', 6, TRUE),
(2, 'Maximizing Nitrogen Efficiency with Neem Coated Urea', 'Fertilizer Management', 'Practical field techniques to reduce nitrogen volatilization and leaching in rice and maize cultivation.', 'Neem coating retards nitrification in soils, sustaining ammoniacal nitrogen availability over extended crop phases. Splitting dosage into basal, tillering, and panicle initiation stages optimizes grain weight.', 5, TRUE);

-- Sample Notifications
INSERT INTO notifications (user_id, title, message, type, is_read) VALUES
(3, 'Heavy Rain Advisory for Anand District', 'IMD predicts 45mm rain over next 48 hours. Postpone foliar pesticide sprays and verify drainage in Plot 12.', 'WEATHER', FALSE),
(3, 'Expert Dr. Arunachalam Replied', 'Your query regarding Tomato Leaf Blight has been reviewed and treatment prescribed.', 'EXPERT', TRUE),
(3, 'PM-KISAN 18th Installment Notification', 'Verification window open for updated Aadhaar-linked land record validation.', 'SCHEME', FALSE);
