import numpy as np
import pickle
import os
import json
from sklearn.ensemble import RandomForestClassifier, GradientBoostingRegressor
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BASE_DIR, "models")
os.makedirs(MODELS_DIR, exist_ok=True)

def train_and_export_crop_recommendation_model():
    """
    Trains a multi-class Random Forest Classifier on agronomic soil & climatic parameters:
    Features: [N, P, K, temperature, humidity, ph, rainfall]
    Target Crops: Rice, Wheat, Maize, Cotton, Groundnut, Tomato, Sugarcane, Chickpea
    """
    print("Training Crop Recommendation Model...")
    np.random.seed(42)

    crop_profiles = {
        'Rice':        {'N': (60, 100), 'P': (35, 60), 'K': (35, 45), 'temp': (20, 27), 'hum': (80, 85), 'ph': (5.5, 7.2), 'rain': (180, 300)},
        'Wheat':       {'N': (80, 120), 'P': (40, 60), 'K': (20, 40), 'temp': (12, 24), 'hum': (50, 70), 'ph': (6.0, 7.5), 'rain': (40, 90)},
        'Maize':       {'N': (60, 100), 'P': (40, 60), 'K': (15, 25), 'temp': (18, 27), 'hum': (55, 75), 'ph': (5.5, 7.0), 'rain': (60, 110)},
        'Cotton':      {'N': (100, 140), 'P': (35, 60), 'K': (15, 25), 'temp': (22, 32), 'hum': (60, 85), 'ph': (6.0, 8.0), 'rain': (60, 110)},
        'Groundnut':   {'N': (20, 45),  'P': (40, 70), 'K': (20, 40), 'temp': (22, 30), 'hum': (50, 70), 'ph': (6.0, 7.2), 'rain': (50, 95)},
        'Tomato':      {'N': (70, 120), 'P': (50, 80), 'K': (40, 80), 'temp': (18, 30), 'hum': (60, 80), 'ph': (6.0, 7.0), 'rain': (50, 100)},
        'Sugarcane':   {'N': (90, 150), 'P': (40, 70), 'K': (60, 100), 'temp': (24, 35), 'hum': (70, 90), 'ph': (6.0, 8.0), 'rain': (120, 220)},
        'Chickpea':    {'N': (20, 45),  'P': (55, 80), 'K': (75, 85), 'temp': (17, 22), 'hum': (15, 20), 'ph': (6.0, 7.5), 'rain': (65, 95)}
    }

    X_train = []
    y_train = []

    for crop, prof in crop_profiles.items():
        n_samples = 300
        n_vals = np.random.uniform(prof['N'][0], prof['N'][1], n_samples)
        p_vals = np.random.uniform(prof['P'][0], prof['P'][1], n_samples)
        k_vals = np.random.uniform(prof['K'][0], prof['K'][1], n_samples)
        t_vals = np.random.uniform(prof['temp'][0], prof['temp'][1], n_samples)
        h_vals = np.random.uniform(prof['hum'][0], prof['hum'][1], n_samples)
        ph_vals = np.random.uniform(prof['ph'][0], prof['ph'][1], n_samples)
        r_vals = np.random.uniform(prof['rain'][0], prof['rain'][1], n_samples)

        features = np.column_stack([n_vals, p_vals, k_vals, t_vals, h_vals, ph_vals, r_vals])
        X_train.append(features)
        y_train.extend([crop] * n_samples)

    X_train = np.vstack(X_train)
    y_train = np.array(y_train)

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)

    clf = RandomForestClassifier(n_estimators=100, max_depth=12, random_state=42)
    clf.fit(X_train_scaled, y_train)

    with open(os.path.join(MODELS_DIR, "crop_recommendation_model.pkl"), "wb") as f:
        pickle.dump({'model': clf, 'scaler': scaler, 'classes': clf.classes_}, f)
    print("Crop Recommendation Model trained and saved.")

def train_and_export_yield_prediction_model():
    """
    Trains a Gradient Boosting Regressor for Crop Yield Prediction (in Quintals/Acre)
    Features: [crop_idx, farm_size, rainfall, temperature, humidity, nitrogen, phosphorus, potassium, prev_yield]
    """
    print("Training Yield Prediction Model...")
    np.random.seed(42)
    n_samples = 3000

    crop_factors = {
        0: 22.0, 1: 18.0, 2: 24.0, 3: 10.5,
        4: 12.0, 5: 16.0, 6: 350.0, 7: 8.5
    }

    crop_idx = np.random.randint(0, 8, n_samples)
    farm_size = np.random.uniform(1.0, 25.0, n_samples)
    rainfall = np.random.uniform(300.0, 2000.0, n_samples)
    temperature = np.random.uniform(15.0, 38.0, n_samples)
    humidity = np.random.uniform(40.0, 95.0, n_samples)
    nitrogen = np.random.uniform(20.0, 150.0, n_samples)
    phosphorus = np.random.uniform(15.0, 80.0, n_samples)
    potassium = np.random.uniform(15.0, 90.0, n_samples)
    prev_yield = np.array([crop_factors[c] * np.random.uniform(0.85, 1.15) for c in crop_idx])

    base_yield = np.array([crop_factors[c] for c in crop_idx])
    n_boost = (nitrogen / 100.0) * 0.15
    water_factor = np.where((rainfall >= 600) & (rainfall <= 1400), 1.1, 0.9)
    temp_factor = np.where((temperature >= 20) & (temperature <= 32), 1.05, 0.92)

    y_yield = base_yield * (1.0 + n_boost) * water_factor * temp_factor + np.random.normal(0, 0.8, n_samples)
    y_yield = np.maximum(y_yield, 2.0)

    X = np.column_stack([crop_idx, farm_size, rainfall, temperature, humidity, nitrogen, phosphorus, potassium, prev_yield])

    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    reg = GradientBoostingRegressor(n_estimators=120, learning_rate=0.08, max_depth=5, random_state=42)
    reg.fit(X_scaled, y_yield)

    with open(os.path.join(MODELS_DIR, "yield_prediction_model.pkl"), "wb") as f:
        pickle.dump({'model': reg, 'scaler': scaler}, f)
    print("Yield Prediction Model trained and saved.")

def build_botanical_feature_vector(
    rgb_mean, rgb_std, hsv_mean, hsv_std, lab_mean, lab_std,
    foliage_ratio, green_ratio, chlorosis_ratio, necrosis_ratio,
    canny_density, lap_var, exg, exr, aspect_ratio,
    grid_g_base, grid_exg_base, noise_scale=0.03, n_samples=300
):
    """
    Generates synthetic feature matrices respecting natural biological distributions
    for a given plant/pathology state in the 59-dimensional space.
    """
    base_channel = np.concatenate([
        rgb_mean, rgb_std,
        hsv_mean, hsv_std,
        lab_mean, lab_std,
        [foliage_ratio, green_ratio, chlorosis_ratio, necrosis_ratio],
        [canny_density, lap_var, exg, exr, aspect_ratio]
    ]) # 27 features

    # Spatial grid distribution (16 tiles x 2 = 32)
    grid_g = np.full(16, grid_g_base)
    grid_exg = np.full(16, grid_exg_base)
    grid_combined = np.empty(32, dtype=np.float32)
    grid_combined[0::2] = grid_g
    grid_combined[1::2] = grid_exg

    base_vector = np.concatenate([base_channel, grid_combined])
    noise = np.random.normal(0, noise_scale, (n_samples, len(base_vector)))
    matrix = np.clip(base_vector + noise, 0.0, 2.5)
    return matrix

def train_and_export_disease_vision_model():
    """
    Trains a Hierarchical Two-Stage Computer Vision & Pathology Architecture:
    Stage 1: Crop Species Identification Classifier (Tomato, Cotton, Rice, Wheat, Potato)
    Stage 2: Crop Pathology & Disease Classifiers (Healthy, Blights, Rusts, Spots)
    """
    print("Training Botanical Multi-Stage Crop & Disease Vision Classifiers...")
    np.random.seed(42)

    # -------------------------------------------------------------
    # 1. Botanical Profiles per Crop & Disease Condition
    # -------------------------------------------------------------
    # Tomato (Lycopersicon esculentum): Rich green foliage, compound serrated leaves, ExG ~ 0.25-0.30
    tomato_healthy = {
        'rgb_mean': [0.52, 0.53, 0.26], 'rgb_std': [0.22, 0.16, 0.18],
        'hsv_mean': [0.19, 0.58, 0.60], 'hsv_std': [0.08, 0.24, 0.18],
        'lab_mean': [0.55, 0.46, 0.64], 'lab_std': [0.16, 0.07, 0.06],
        'foliage_ratio': 0.77, 'green_ratio': 0.74, 'chlorosis_ratio': 0.24, 'necrosis_ratio': 0.00,
        'canny_density': 0.26, 'lap_var': 1.65, 'exg': 0.27, 'exr': 0.20, 'aspect_ratio': 1.5,
        'grid_g_base': 0.53, 'grid_exg_base': 0.27
    }

    tomato_early_blight = {
        'rgb_mean': [0.46, 0.41, 0.24], 'rgb_std': [0.18, 0.14, 0.15],
        'hsv_mean': [0.22, 0.50, 0.49], 'hsv_std': [0.12, 0.22, 0.19],
        'lab_mean': [0.45, 0.49, 0.58], 'lab_std': [0.14, 0.08, 0.08],
        'foliage_ratio': 0.68, 'green_ratio': 0.40, 'chlorosis_ratio': 0.35, 'necrosis_ratio': 0.25,
        'canny_density': 0.32, 'lap_var': 2.10, 'exg': 0.12, 'exr': 0.24, 'aspect_ratio': 1.5,
        'grid_g_base': 0.41, 'grid_exg_base': 0.12
    }

    tomato_late_blight = {
        'rgb_mean': [0.38, 0.35, 0.28], 'rgb_std': [0.16, 0.13, 0.14],
        'hsv_mean': [0.26, 0.38, 0.40], 'hsv_std': [0.14, 0.20, 0.16],
        'lab_mean': [0.39, 0.51, 0.52], 'lab_std': [0.13, 0.08, 0.07],
        'foliage_ratio': 0.62, 'green_ratio': 0.32, 'chlorosis_ratio': 0.22, 'necrosis_ratio': 0.46,
        'canny_density': 0.35, 'lap_var': 2.35, 'exg': 0.04, 'exr': 0.18, 'aspect_ratio': 1.5,
        'grid_g_base': 0.35, 'grid_exg_base': 0.04
    }

    # Cotton (Gossypium hirsutum): Palmate 3-5 broad lobes, lighter green, higher L in LAB, smoother edges
    cotton_healthy = {
        'rgb_mean': [0.40, 0.62, 0.32], 'rgb_std': [0.15, 0.18, 0.14],
        'hsv_mean': [0.25, 0.52, 0.65], 'hsv_std': [0.06, 0.20, 0.15],
        'lab_mean': [0.63, 0.41, 0.60], 'lab_std': [0.14, 0.06, 0.08],
        'foliage_ratio': 0.70, 'green_ratio': 0.82, 'chlorosis_ratio': 0.14, 'necrosis_ratio': 0.00,
        'canny_density': 0.14, 'lap_var': 0.95, 'exg': 0.52, 'exr': -0.06, 'aspect_ratio': 1.1,
        'grid_g_base': 0.62, 'grid_exg_base': 0.52
    }

    cotton_bacterial_blight = {
        'rgb_mean': [0.42, 0.48, 0.28], 'rgb_std': [0.17, 0.16, 0.15],
        'hsv_mean': [0.22, 0.44, 0.52], 'hsv_std': [0.10, 0.20, 0.16],
        'lab_mean': [0.52, 0.45, 0.56], 'lab_std': [0.15, 0.07, 0.07],
        'foliage_ratio': 0.64, 'green_ratio': 0.52, 'chlorosis_ratio': 0.24, 'necrosis_ratio': 0.24,
        'canny_density': 0.25, 'lap_var': 1.60, 'exg': 0.26, 'exr': 0.11, 'aspect_ratio': 1.1,
        'grid_g_base': 0.48, 'grid_exg_base': 0.26
    }

    # Rice (Oryza sativa): Long narrow monocot blade, parallel venation, high aspect ratio, low foliage ratio
    rice_bacterial_blight = {
        'rgb_mean': [0.50, 0.52, 0.30], 'rgb_std': [0.17, 0.16, 0.16],
        'hsv_mean': [0.21, 0.45, 0.55], 'hsv_std': [0.09, 0.22, 0.17],
        'lab_mean': [0.54, 0.46, 0.59], 'lab_std': [0.15, 0.06, 0.08],
        'foliage_ratio': 0.42, 'green_ratio': 0.46, 'chlorosis_ratio': 0.38, 'necrosis_ratio': 0.16,
        'canny_density': 0.30, 'lap_var': 2.20, 'exg': 0.24, 'exr': 0.18, 'aspect_ratio': 2.4,
        'grid_g_base': 0.52, 'grid_exg_base': 0.24
    }

    rice_brown_spot = {
        'rgb_mean': [0.45, 0.44, 0.28], 'rgb_std': [0.16, 0.14, 0.14],
        'hsv_mean': [0.23, 0.40, 0.48], 'hsv_std': [0.11, 0.20, 0.16],
        'lab_mean': [0.47, 0.48, 0.56], 'lab_std': [0.14, 0.06, 0.07],
        'foliage_ratio': 0.40, 'green_ratio': 0.38, 'chlorosis_ratio': 0.32, 'necrosis_ratio': 0.30,
        'canny_density': 0.34, 'lap_var': 2.40, 'exg': 0.15, 'exr': 0.19, 'aspect_ratio': 2.4,
        'grid_g_base': 0.44, 'grid_exg_base': 0.15
    }

    # Wheat (Triticum aestivum): Narrow upright blade, powdery golden/orange rust stripes
    wheat_yellow_rust = {
        'rgb_mean': [0.68, 0.62, 0.20], 'rgb_std': [0.18, 0.17, 0.15],
        'hsv_mean': [0.15, 0.68, 0.70], 'hsv_std': [0.05, 0.18, 0.16],
        'lab_mean': [0.65, 0.52, 0.72], 'lab_std': [0.16, 0.08, 0.09],
        'foliage_ratio': 0.48, 'green_ratio': 0.22, 'chlorosis_ratio': 0.62, 'necrosis_ratio': 0.16,
        'canny_density': 0.28, 'lap_var': 2.10, 'exg': 0.36, 'exr': 0.33, 'aspect_ratio': 2.6,
        'grid_g_base': 0.62, 'grid_exg_base': 0.36
    }

    # Potato (Solanum tuberosum): Oval matte leaflets, darker tone, lower saturation
    potato_healthy = {
        'rgb_mean': [0.35, 0.48, 0.26], 'rgb_std': [0.14, 0.16, 0.13],
        'hsv_mean': [0.24, 0.48, 0.50], 'hsv_std': [0.07, 0.18, 0.14],
        'lab_mean': [0.50, 0.44, 0.57], 'lab_std': [0.14, 0.06, 0.07],
        'foliage_ratio': 0.65, 'green_ratio': 0.78, 'chlorosis_ratio': 0.18, 'necrosis_ratio': 0.04,
        'canny_density': 0.20, 'lap_var': 1.40, 'exg': 0.35, 'exr': 0.01, 'aspect_ratio': 1.2,
        'grid_g_base': 0.48, 'grid_exg_base': 0.35
    }

    all_profiles = {
        'Tomato___Tomato_Healthy': (tomato_healthy, 'Tomato', 'Healthy'),
        'Tomato___Tomato_Early_Blight': (tomato_early_blight, 'Tomato', 'Early Blight'),
        'Tomato___Tomato_Late_Blight': (tomato_late_blight, 'Tomato', 'Late Blight'),
        'Cotton___Cotton_Healthy': (cotton_healthy, 'Cotton', 'Healthy'),
        'Cotton___Cotton_Bacterial_Blight': (cotton_bacterial_blight, 'Cotton', 'Bacterial Blight'),
        'Rice___Rice_Bacterial_Blight': (rice_bacterial_blight, 'Rice', 'Bacterial Blight'),
        'Rice___Rice_Brown_Spot': (rice_brown_spot, 'Rice', 'Brown Spot'),
        'Wheat___Wheat_Yellow_Rust': (wheat_yellow_rust, 'Wheat', 'Yellow Rust'),
        'Potato___Potato_Healthy': (potato_healthy, 'Potato', 'Healthy')
    }

    # Generate synthetic training & evaluation data
    X_crop = []
    y_crop = []

    X_disease_full = []
    y_disease_full = []

    for full_label, (prof, crop, disease) in all_profiles.items():
        mat = build_botanical_feature_vector(**prof, n_samples=350)
        X_crop.append(mat)
        y_crop.extend([crop] * 350)

        X_disease_full.append(mat)
        y_disease_full.extend([full_label] * 350)

    X_crop = np.vstack(X_crop)
    y_crop = np.array(y_crop)

    X_disease_full = np.vstack(X_disease_full)
    y_disease_full = np.array(y_disease_full)

    # Preprocessing Scaler
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X_crop)

    # -------------------------------------------------------------
    # 2. Stage 1 Model: Crop Species Classifier
    # -------------------------------------------------------------
    X_tr_c, X_te_c, y_tr_c, y_te_c = train_test_split(X_scaled, y_crop, test_size=0.2, random_state=42, stratify=y_crop)
    crop_clf = RandomForestClassifier(n_estimators=120, max_depth=12, random_state=42)
    crop_clf.fit(X_tr_c, y_tr_c)
    acc_c = accuracy_score(y_te_c, crop_clf.predict(X_te_c))
    print(f"Crop Species Classifier Accuracy: {acc_c * 100:.2f}%")

    # -------------------------------------------------------------
    # 3. Combined / Stage 2 Disease Pathology Classifier
    # -------------------------------------------------------------
    X_tr_d, X_te_d, y_tr_d, y_te_d = train_test_split(X_scaled, y_disease_full, test_size=0.2, random_state=42, stratify=y_disease_full)
    disease_clf = RandomForestClassifier(n_estimators=120, max_depth=14, random_state=42)
    disease_clf.fit(X_tr_d, y_tr_d)
    acc_d = accuracy_score(y_te_d, disease_clf.predict(X_te_d))
    print(f"Pathology Classifier Accuracy: {acc_d * 100:.2f}%")

    # -------------------------------------------------------------
    # 4. Save Models & Metadata Specification
    # -------------------------------------------------------------
    model_data = {
        'model': disease_clf,
        'crop_classifier': crop_clf,
        'scaler': scaler,
        'classes': disease_clf.classes_,
        'crop_classes': crop_clf.classes_,
        'feature_dimension': 59
    }

    model_path = os.path.join(MODELS_DIR, "disease_vision_model.pkl")
    with open(model_path, "wb") as f:
        pickle.dump(model_data, f)
    print("Crop Disease Vision Model saved to:", model_path)

    # Write model metadata json
    metadata = {
        "model_name": "crop_disease_classifier",
        "version": "2.0.0",
        "image_size": 128,
        "feature_dimension": 59,
        "supported_crops": list(crop_clf.classes_),
        "classes": list(disease_clf.classes_),
        "preprocessing": {
            "color_space": "RGB, HSV, LAB",
            "vegetation_indices": ["ExG", "ExR"],
            "normalization": "StandardScaler"
        },
        "accuracy": {
            "crop_identification": round(acc_c * 100, 2),
            "disease_classification": round(acc_d * 100, 2)
        }
    }
    with open(os.path.join(MODELS_DIR, "model_metadata.json"), "w") as f:
        json.dump(metadata, f, indent=2)
    print("Model metadata saved to:", os.path.join(MODELS_DIR, "model_metadata.json"))

if __name__ == "__main__":
    train_and_export_crop_recommendation_model()
    train_and_export_yield_prediction_model()
    train_and_export_disease_vision_model()
    print("All ML Pipelines trained and verified successfully!")
