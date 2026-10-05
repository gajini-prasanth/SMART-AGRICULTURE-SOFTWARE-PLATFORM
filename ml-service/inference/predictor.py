import os
import json
import pickle
import hashlib
import numpy as np
from preprocessing.image_preprocessor import preprocess_image_features

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BASE_DIR, "models")

class MLPredictor:
    def __init__(self):
        # Load Crop Recommendation Model
        crop_path = os.path.join(MODELS_DIR, "crop_recommendation_model.pkl")
        with open(crop_path, "rb") as f:
            data = pickle.load(f)
            self.crop_model = data['model']
            self.crop_scaler = data['scaler']
            self.crop_classes = data['classes']

        # Load Yield Prediction Model
        yield_path = os.path.join(MODELS_DIR, "yield_prediction_model.pkl")
        with open(yield_path, "rb") as f:
            data = pickle.load(f)
            self.yield_model = data['model']
            self.yield_scaler = data['scaler']

        # Load Multi-Stage Disease Vision Model & Metadata
        disease_path = os.path.join(MODELS_DIR, "disease_vision_model.pkl")
        with open(disease_path, "rb") as f:
            data = pickle.load(f)
            self.disease_model = data['model']
            self.disease_scaler = data['scaler']
            self.disease_classes = data['classes']
            self.crop_classifier = data.get('crop_classifier')
            self.crop_vision_classes = data.get('crop_classes')

        meta_path = os.path.join(MODELS_DIR, "model_metadata.json")
        if os.path.exists(meta_path):
            with open(meta_path, "r") as f:
                self.metadata = json.load(f)
        else:
            self.metadata = {"model_name": "crop_disease_classifier", "version": "2.0.0"}

        self.crop_map = {
            "rice": 0, "wheat": 1, "maize": 2, "cotton": 3,
            "groundnut": 4, "tomato": 5, "sugarcane": 6, "chickpea": 7
        }

        # Comprehensive Agronomic Knowledge Base
        self.knowledge = {
            "Tomato": {
                "Healthy": {
                    "symptoms": "Foliage exhibits vigorous dark green coloration, fully intact chloroplast structure, smooth compound leaflet margins without chlorosis, concentric rings, or necrosis.",
                    "causes": "Optimal soil moisture tension, balanced macronutrient absorption (N-P-K), and absence of fungal or viral infection.",
                    "recommended_action": "No chemical intervention needed. Continue regular organic foliar sprays (e.g. seaweed extract or 19:19:19 @ 3g/L) and maintain drip irrigation scheduling.",
                    "prevention": "Ensure adequate staking and mulching to keep lower leaves off the ground; monitor field weekly for early pest vectors like whiteflies."
                },
                "Early Blight": {
                    "symptoms": "Concentric dark brown to black rings ('target-board' lesions) predominantly on older lower foliage, surrounded by a distinct yellow chlorotic halo.",
                    "causes": "Pathogen Alternaria solani fungal spores spread via irrigation splash and elevated humidity during temperatures between 24-29°C.",
                    "recommended_action": "Foliar spray of Mancozeb 75% WP (2.5 g/L) or Copper Oxychloride 50% WP (3.0 g/L). For advanced infection, apply Azoxystrobin 23% SC (1 ml/L). Prune severely infected lower leaves.",
                    "prevention": "Strict 3-year solanaceous crop rotation, drip irrigation to avoid leaf wetness, and apply thick organic straw mulch."
                },
                "Late Blight": {
                    "symptoms": "Water-soaked, rapidly enlarging dark brown/black lesions on leaves and stems, with delicate white mildew/spores visible on leaf undersides in humid mornings.",
                    "causes": "Oomycete pathogen Phytophthora infestans thriving in cool, persistently wet conditions (15-22°C with high relative humidity).",
                    "recommended_action": "Immediate systemic intervention: spray Cymoxanil 8% + Mancozeb 64% WP (2 g/L) or Metalaxyl-M + Mancozeb (2.5 g/L). Remove and bury infected plants immediately.",
                    "prevention": "Ensure good drainage channels, maintain wider planting row spacing for maximum airflow, and destroy solanaceous cull piles."
                }
            },
            "Cotton": {
                "Healthy": {
                    "symptoms": "Broad palmate lobes with healthy light-green canopy, robust vascular veins, and zero angular water-soaked leaf spots.",
                    "causes": "Balanced soil fertility, adequate sunlight, and absence of bollworm/bacterial blight pressure.",
                    "recommended_action": "Maintain vegetative balance. Apply balanced micronutrient spray (Zinc + Boron) during squaring/flowering.",
                    "prevention": "Scout weekly for sucking pests (aphids, jassids); maintain clean field borders."
                },
                "Bacterial Blight": {
                    "symptoms": "Angular water-soaked leaf spots delimited by veins, turning dark brown/black ('angular leaf spot') and advancing to black arm on stems.",
                    "causes": "Xanthomonas citri pv. malvacearum bacterial pathogen penetrating stomatal openings during warm rainy spells.",
                    "recommended_action": "Foliar spray of Streptocycline (100 ppm, approx 1g in 10L water) mixed with Copper Oxychloride (2.5 g/L). Avoid overhead sprinkling.",
                    "prevention": "Use acid-delinted certified seeds; practice crop rotation and destroy post-harvest cotton crop residues."
                }
            },
            "Rice": {
                "Bacterial Blight": {
                    "symptoms": "Water-soaked lesions starting at leaf tips and margins, expanding into wavy yellowish-white stripes along the blade.",
                    "causes": "Xanthomonas oryzae pv. oryzae bacteria entering through leaf hydathodes and wind-induced blade wounds.",
                    "recommended_action": "Drain excess stagnant water from paddy fields. Apply bleaching powder (5 kg/ha) into standing water and foliar spray Streptocycline + Copper Oxychloride.",
                    "prevention": "Avoid excessive nitrogen top-dressing during cloudy or cyclone weather; plant resistant varieties (e.g., IR64, Swarna Sub1)."
                },
                "Brown Spot": {
                    "symptoms": "Numerous small, circular to oval reddish-brown spots with gray or whitish center resembling sesame seeds across leaf blades.",
                    "causes": "Bipolaris oryzae fungus, strongly aggravated by poor soil nutrition and potassium/silicon deficiencies.",
                    "recommended_action": "Foliar spray with Propiconazole 25% EC (1 ml/L) or Carbendazim + Mancozeb (2 g/L).",
                    "prevention": "Apply balanced potassium fertilizer (Muriate of Potash) and zinc sulfate during basal preparation."
                }
            },
            "Wheat": {
                "Yellow Rust": {
                    "symptoms": "Linear stripes of bright yellow to orange powdery pustules aligned parallel along leaf veins ('stripe rust').",
                    "causes": "Puccinia striiformis f. sp. tritici fungus favored by cool, moist weather (10-18°C) in northern agricultural belts.",
                    "recommended_action": "Foliar application of Propiconazole 25% EC (Tilt) @ 1 ml per liter of water (200 ml/acre) at first sign of stripe pustules.",
                    "prevention": "Plant approved rust-resistant cultivars (HD 2967, PBW 550); timely sowing to bypass peak winter spore clouds."
                }
            },
            "Potato": {
                "Healthy": {
                    "symptoms": "Dark green matte leaflets, smooth foliage margins, intact petiole structure.",
                    "causes": "Optimal soil moisture, balanced potassium, and healthy seed tuber origin.",
                    "recommended_action": "Maintain ridge earthing-up and continue routine monitoring.",
                    "prevention": "Use certified seed tubers and maintain crop rotation with non-solanaceous crops."
                }
            }
        }

    def predict_crops(self, n: float, p: float, k: float, temp: float, humidity: float, ph: float, rainfall: float, top_k=3):
        feats = np.array([[n, p, k, temp, humidity, ph, rainfall]])
        feats_scaled = self.crop_scaler.transform(feats)
        probs = self.crop_model.predict_proba(feats_scaled)[0]
        top_indices = np.argsort(probs)[::-1][:top_k]

        results = []
        for idx in top_indices:
            crop_name = self.crop_classes[idx]
            confidence = float(probs[idx] * 100.0)
            results.append({
                "crop": crop_name,
                "confidence_score": round(confidence, 2)
            })
        return results

    def predict_yield(self, crop: str, farm_size: float, rainfall: float, temp: float, humidity: float,
                      n: float, p: float, k: float, prev_yield: float):
        crop_lower = crop.lower()
        crop_id = self.crop_map.get(crop_lower, 0)
        
        feats = np.array([[crop_id, farm_size, rainfall, temp, humidity, n, p, k, prev_yield]])
        feats_scaled = self.yield_scaler.transform(feats)
        pred_per_acre = float(self.yield_model.predict(feats_scaled)[0])
        pred_per_acre = max(round(pred_per_acre, 2), 1.5)
        total_prod = round(pred_per_acre * farm_size, 2)

        factors = []
        if rainfall > 1200:
            factors.append("High precipitation positive for water-intensive root phase")
        elif rainfall < 500:
            factors.append("Low rainfall requires supplementary drip or canal irrigation")
        else:
            factors.append("Optimal soil moisture levels detected")

        if temp > 33:
            factors.append("Elevated heat index requires evaporation management")
        elif temp < 18:
            factors.append("Mild cold period favors winter vegetative growth")

        if n > 100:
            factors.append("High nitrogen supports vigorous canopy and vegetative yield")

        return {
            "estimated_yield_per_acre": pred_per_acre,
            "unit": "Quintals / Acre",
            "total_expected_production": total_prod,
            "production_unit": "Quintals",
            "confidence_range": f"{round(pred_per_acre * 0.92, 1)} - {round(pred_per_acre * 1.08, 1)} Quintals/Acre",
            "influencing_factors": factors
        }

    def predict_disease_from_bytes(self, image_bytes: bytes, crop_hint: str = "Tomato"):
        """
        Two-stage Computer Vision plant analysis with crop species verification & pathology diagnosis.
        """
        # Calculate image hash for tracking and preventing stale results
        image_hash = hashlib.sha256(image_bytes).hexdigest()[:16]

        # 1. Feature extraction using Real CV Preprocessor (59 botanical features)
        feat_vec = preprocess_image_features(image_bytes)
        feat_vec_scaled = self.disease_scaler.transform([feat_vec])

        # -------------------------------------------------------------
        # STAGE 1: Crop Identification
        # -------------------------------------------------------------
        if self.crop_classifier is not None:
            crop_probs = self.crop_classifier.predict_proba(feat_vec_scaled)[0]
            crop_classes = list(self.crop_vision_classes)
            top_crop_idx = int(np.argmax(crop_probs))
            identified_crop = crop_classes[top_crop_idx]
            crop_confidence = float(crop_probs[top_crop_idx])
        else:
            identified_crop = "Tomato"
            crop_confidence = 0.85

        # -------------------------------------------------------------
        # STAGE 2: Pathology & Disease Classification
        # -------------------------------------------------------------
        disease_probs = self.disease_model.predict_proba(feat_vec_scaled)[0]
        disease_classes = list(self.disease_classes)

        # Ranked list of all predictions
        sorted_indices = np.argsort(disease_probs)[::-1]
        top_predictions = []
        for idx in sorted_indices[:3]:
            label = disease_classes[idx]
            c_name, d_name = self._parse_label(label)
            prob_val = float(disease_probs[idx])
            top_predictions.append({
                "raw_label": label,
                "crop": c_name,
                "disease": d_name,
                "confidence": round(prob_val * 100.0, 1),
                "probability": round(prob_val, 4)
            })

        best_idx = int(sorted_indices[0])
        best_raw_label = disease_classes[best_idx]
        best_crop, best_disease = self._parse_label(best_raw_label)
        raw_confidence = float(disease_probs[best_idx])

        # -------------------------------------------------------------
        # STAGE 3: Crop Mismatch & Hint Validation Logic
        # -------------------------------------------------------------
        selected_crop_clean = (crop_hint or "Tomato").strip()
        crop_mismatch = False
        mismatch_message = ""

        # If user explicitly selected a crop, check if model saw something substantially different
        if selected_crop_clean.lower() != identified_crop.lower() and crop_confidence >= 0.70:
            crop_mismatch = True
            mismatch_message = (
                f"Crop mismatch detected: You selected '{selected_crop_clean}', but visual analysis indicates "
                f"this leaf belongs to '{identified_crop}' with {round(crop_confidence * 100, 1)}% confidence. "
                f"Please ensure you uploaded a clear {selected_crop_clean} foliage image."
            )

        # If user selected Tomato and the identified crop is Tomato, ensure we evaluate Tomato pathology classes
        if selected_crop_clean.lower() == "tomato":
            tomato_candidates = [
                (i, disease_classes[i], float(disease_probs[i]))
                for i in range(len(disease_classes))
                if disease_classes[i].startswith("Tomato___")
            ]
            if tomato_candidates:
                # Rank tomato-specific classes
                tomato_candidates.sort(key=lambda x: x[2], reverse=True)
                top_tomato = tomato_candidates[0]
                # If top prediction was already Tomato or crop matches, use tomato prediction
                if identified_crop.lower() == "tomato" or best_crop.lower() == "tomato":
                    best_crop, best_disease = self._parse_label(top_tomato[1])
                    # Normalize within-crop confidence
                    sum_tomato = sum(c[2] for c in tomato_candidates) or 1.0
                    raw_confidence = top_tomato[2] / sum_tomato

        # -------------------------------------------------------------
        # STAGE 4: Confidence Thresholding & Assessment
        # -------------------------------------------------------------
        final_confidence_pct = round(raw_confidence * 100.0, 1)

        confidence_level = "HIGH"
        if final_confidence_pct >= 80.0:
            confidence_level = "HIGH"
        elif final_confidence_pct >= 50.0:
            confidence_level = "MODERATE"
        else:
            confidence_level = "LOW"

        # -------------------------------------------------------------
        # STAGE 5: Dynamic Agronomic Guidance Retrieval
        # -------------------------------------------------------------
        disease_info = self._get_disease_guidance(best_crop, best_disease)

        return {
            "success": True,
            "image_hash": image_hash,
            "crop_name": best_crop,
            "detected_disease": best_disease,
            "confidence_percentage": final_confidence_pct,
            "confidence_level": confidence_level,
            "crop_mismatch": crop_mismatch,
            "mismatch_message": mismatch_message,
            "identified_crop": identified_crop,
            "crop_confidence": round(crop_confidence * 100.0, 1),
            "top_predictions": top_predictions,
            "symptoms": disease_info["symptoms"],
            "possible_causes": disease_info["causes"],
            "recommended_actions": disease_info["recommended_action"],
            "prevention_methods": disease_info["prevention"],
            "model_version": self.metadata.get("version", "2.0.0"),
            "disclaimer": "AI-generated agricultural guidance. Treatment decisions should be confirmed with a qualified agricultural expert or extension officer before chemical application."
        }

    def _parse_label(self, label: str):
        if "___" in label:
            parts = label.split("___")
            crop = parts[0]
            disease = parts[1].replace("_", " ")
            if disease.startswith(crop + " "):
                disease = disease[len(crop) + 1:]
            return crop, disease
        elif "_" in label:
            parts = label.split("_")
            return parts[0], " ".join(parts[1:])
        return label, "Unknown"

    def _get_disease_guidance(self, crop: str, disease: str):
        crop_data = self.knowledge.get(crop, self.knowledge.get("Tomato", {}))
        for key in crop_data:
            if key.lower() in disease.lower() or disease.lower() in key.lower():
                return crop_data[key]

        # Default fallback
        if "Healthy" in disease:
            return self.knowledge["Tomato"]["Healthy"]
        return self.knowledge["Tomato"]["Early Blight"]
