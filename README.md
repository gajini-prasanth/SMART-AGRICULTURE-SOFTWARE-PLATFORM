# SMART AGRICULTURE SOFTWARE PLATFORM
**Enterprise Software-Only Agricultural Decision Support System**

A complete software-only smart agriculture platform built without physical IoT hardware or microcontrollers. Provides real-time agro-meteorology, computer vision crop disease diagnostics, ML crop recommendation, Gradient Boosting harvest yield prediction, mandi commodity price intelligence, government schemes, and expert agronomist consultations.

---

## 🚀 Key Highlights & Tech Stack

- **Frontend:** React 19, Vite, Chart.js, Lucide Icons, Custom Agronomic Design System.
- **Backend:** Java 21, Spring Boot 3.3.4, Spring Data JPA, Spring Security (Stateless JWT + BCrypt), RestTemplate Microservice Bridge.
- **AI & Machine Learning:** Python 3.14, FastAPI, Scikit-Learn, NumPy, Pillow Computer Vision pipeline.
- **Database:** MySQL (19 Relational Tables with constraints, indexes, and official verified seed datasets).

---

## 🌿 Core Modules

1. **Farmer Dashboard:** Acreage totals, crop allocation doughnut chart, price trends, live weather alerts, and disease incident warnings.
2. **Farm Land & Plot Management:** Multi-plot records, soil classifications, acreage, and irrigation types.
3. **AI Crop Recommendation:** Random Forest multi-class model evaluating soil NPK, pH, and climatic attributes.
4. **Computer Vision Leaf Disease Diagnosis:** Image upload with statistical color and texture extraction, pathogen classification, confidence scoring, and agronomic treatment guidance.
5. **Agro Weather Advisory:** 7-day agricultural forecast, humidity indices, and precipitation warnings.
6. **Mandi Market Prices:** APMC benchmark prices, filterable by commodity, state, and market yard.
7. **Scientific Fertilizer Guidance:** Targeted NPK deficiency corrections, dosage calculations, and application timing.
8. **ML Harvest Yield Prediction:** Gradient Boosting Regressor forecasting harvest yield per acre and production confidence intervals.
9. **Government Schemes:** Verified central & state subsidy portals (PM-KISAN, PMFBY, PKVY, SMAM, Soil Health Card).
10. **Expert Agronomist Consultations:** Direct advisory portal between farmers and certified agricultural scientists.
11. **Platform Administration:** User role management, scheme catalog management, and audit logs.

---

## 🔑 Preset Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Farmer** | `ramesh.farmer@smartagri.com` | `Password@123` |
| **Agronomist Expert** | `expert.arun@smartagri.com` | `Password@123` |
| **Platform Administrator** | `admin@smartagri.com` | `Password@123` |

---

## 🛠️ Running the Platform Locally

### 1. Database
Import the SQL schema into your local MySQL server:
```bash
mysql -u root smart_agri_db < database/schema.sql
```

### 2. Python ML Microservice
```bash
cd ml-service
python -m uvicorn main:app --host 127.0.0.1 --port 8000
```

### 3. Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```

### 4. React Frontend
```bash
cd frontend
npm run dev
```
Open **[http://127.0.0.1:5173](http://127.0.0.1:5173)** in your browser.

## Production deployment (Docker Compose)

This repository contains three services: React frontend, Spring Boot API, and Python ML inference. Deploy them together on a Docker-capable host.

1. Provision a managed MySQL 8 database and create/import the existing `smart_agri_db` schema. The schema file contains destructive `DROP TABLE` statements, so back up existing data and do not rerun it against a populated database. For a fresh database only, inspect and run `database/schema.sql`.
2. Copy `.env.example` to `.env` and fill in the managed MySQL host, database user/password, and a newly generated JWT secret.
3. Start with `docker compose up -d --build`.
4. Open the host URL. Nginx serves the frontend and proxies `/api/` requests to Spring Boot.

The Spring Boot service uses `DDL_AUTO=validate` in production so Hibernate does not alter the schema. Confirm the schema matches the JPA entities before deployment. Uploaded disease images are stored in the Docker named volume `uploads`. Back up this volume separately.

### Service requirements

- Java 21 for the backend.
- Python 3.11 for the pinned ML dependencies.
- Node.js 22 for the frontend build.
- MySQL 8 or compatible MySQL service.
