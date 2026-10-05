# SMART AGRICULTURE SOFTWARE PLATFORM
## Comprehensive System & Architecture Documentation

---

### 1. Project Abstract
The **Smart Agriculture Software Platform** is an enterprise-grade, software-only decision support and crop management system tailored for farmers, agronomists, and agricultural researchers. It synthesizes real-time agro-meteorology, computer vision leaf pathology diagnostics, multi-class machine learning crop suitability algorithms, Gradient Boosting harvest yield forecasting, and government subsidy knowledge bases into a centralized web portal.

### 2. Problem Statement
Smallholder and commercial farmers continually face high risks from unpredictable weather events, soil depletion, delayed disease identification leading to crop failure, volatile mandi market prices, and lack of streamlined access to government financial subsidies. Existing systems are often fragmented or require cost-prohibitive IoT sensors and microcontroller hardware that are difficult to deploy and maintain at scale.

### 3. Proposed Software-Only Solution
This platform delivers a 100% software, AI, and cloud-driven architecture:
- **No hardware, microcontrollers (ESP32/Arduino), or physical sensor dependencies.**
- **Computer Vision Pipeline:** Real leaf image RGB/HSV feature preprocessing and Random Forest vision classification for instant disease diagnosis.
- **Machine Learning Crop Recommendation:** Random Forest multi-class model matching soil NPK, pH, moisture, and rainfall.
- **Gradient Boosting Yield Prediction:** Non-linear harvest projection engine factoring previous yields and environmental stressors.
- **Mandi Market Dynamics:** Track APMC modal prices, ranges, and state markets.
- **Interactive Agronomist Desk:** Bi-directional consultation portal connecting farmers directly with plant pathologists.

---

### 4. System Architecture
```
+-----------------------------------------------------------------------------------+
|                           REACT FRONTEND (Vite / SPA)                            |
|  - Farmer Dashboard       - Farm Management       - AI Crop Recommendation       |
|  - CV Disease Diagnostic   - Mandi Price Tracker   - Weather & Irrigation Alerts  |
|  - Fertilizer Calculator  - Harvest Yield Model   - Expert Consultation Portal    |
+-----------------------------------------+-----------------------------------------+
                                          | REST API (HTTP / JSON / JWT)
                                          v
+-----------------------------------------------------------------------------------+
|                        SPRING BOOT BACKEND (Java 21 / Port 8080)                  |
|  - Spring Security (Stateless JWT, BCrypt, Role-Based Access Control)             |
|  - RestTemplate Microservice Bridge to Python Inference Engine                    |
|  - Spring Data JPA (Repositories, Transactions, Audit Logging)                   |
|  - Multi-tenant Architecture (Farmer, Agronomist Expert, Platform Admin)         |
+--------------------+-------------------------------------+------------------------+
                     |                                     |
                     | RestTemplate (JSON / Multipart)     | JDBC / JPA ORM
                     v                                     v
+------------------------------------+    +-----------------------------------------+
|     PYTHON FASTAPI ML SERVICE      |    |            MYSQL DATABASE               |
|            (Port 8000)             |    |        (smart_agri_db / Port 3306)       |
|  - PIL & NumPy CV Preprocessor     |    |  - users & roles (BCrypt credentials)   |
|  - Scikit-Learn Classifiers        |    |  - farmers, experts, farms              |
|  - Random Forest Crop Model        |    |  - crops, crop_diseases, fertilizers    |
|  - Gradient Boosting Yield Model   |    |  - disease_predictions, recommendations |
|  - 64-dim Vision Feature Model     |    |  - market_prices, government_schemes    |
+------------------------------------+    |  - expert_queries, responses, audits    |
                                          +-----------------------------------------+
```

---

### 5. Database Schema & Tables
The relational MySQL schema is normalized with foreign keys, cascading constraints, and multi-column indexes:
1. `users` — Authentication credentials, roles, email, active status.
2. `roles` — `ROLE_FARMER`, `ROLE_EXPERT`, `ROLE_ADMIN`.
3. `farmers` — Agricultural profiles: state, district, soil type, irrigation type, farm size.
4. `experts` — Agronomist credentials: specialization, license number, organization.
5. `farms` — Individual land plots, acreage, current crop, planting and harvest dates.
6. `crops` — Master agronomic requirements: NPK bounds, rainfall, temperature, days to maturity.
7. `crop_diseases` — Diagnostic library: symptoms, causes, chemical treatments, prevention.
8. `disease_predictions` — Logged leaf image classifications with confidence scores and file paths.
9. `crop_recommendations` — Stored recommendations with model decision reasoning.
10. `fertilizers` — Catalog: NPK ratios, composition percentages, safe dosages.
11. `fertilizer_recommendations` — Soil test based nutrient correction prescriptions.
12. `market_prices` — APMC mandi benchmark prices by crop, state, and date.
13. `yield_predictions` — Gradient Boosting forecast records with confidence intervals.
14. `government_schemes` — PM-KISAN, PMFBY, PKVY, SMAM subsidy parameters and portal URLs.
15. `expert_queries` — Farmer consultation requests and uploaded leaf images.
16. `expert_responses` — Agronomist treatment plans and verified advice.
17. `articles` — Agronomic publications, pest scouting protocols, and field guides.
18. `notifications` — High-priority weather warnings and consultation updates.
19. `audit_logs` — System security trails and administrative events.

---

### 6. User Roles and Permissions Matrix
| Feature / Module | Farmer | Agriculture Expert | Platform Admin |
| :--- | :---: | :---: | :---: |
| Self-Registration & Profile Editing | Yes | Yes | Yes |
| Manage Farm Holdings & Plots | Yes | Read-Only | Read-Only |
| Run AI Crop Recommendation | Yes | Yes | Yes |
| Upload Leaf Scan & Vision AI Diagnosis | Yes | Yes | Yes |
| Request Agronomist Second Opinion | Yes | N/A | N/A |
| Review Farmer Cases & Prescribe Treatment | N/A | Yes | Yes |
| Mandi Price Dashboard | Yes | Yes | Yes (CRUD) |
| Government Schemes Directory | Yes | Yes | Yes (CRUD) |
| Publish Agronomic Guides & Articles | Read | Yes | Yes (CRUD) |
| User Directory & Role Governance | No | No | Yes |

---

### 7. Installation and Launch Guide

#### Prerequisites
- Java 21 LTS (`java -version`)
- Maven 3.9+ (`mvn -version`)
- Python 3.10+ with `scikit-learn`, `fastapi`, `uvicorn`, `numpy`, `pillow`
- Node.js 18+ and npm
- MySQL Server (e.g., via XAMPP or local standalone on port 3306)

#### Step 1: Database Setup
Execute the SQL schema in MySQL:
```bash
mysql -u root -p < database/schema.sql
```

#### Step 2: Start Python ML Microservice
```bash
cd ml-service
python training/train_models.py
uvicorn main:app --host 127.0.0.1 --port 8000
```

#### Step 3: Start Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```

#### Step 4: Start React Frontend
```bash
cd frontend
npm install
npm run dev
```
Navigate your browser to `http://127.0.0.1:5173`.

---

### 8. Preset Testing Credentials
- **Farmer Account:** `ramesh.farmer@smartagri.com` / `Password@123`
- **Agronomist Expert Account:** `expert.arun@smartagri.com` / `Password@123`
- **Administrator Account:** `admin@smartagri.com` / `Password@123`
