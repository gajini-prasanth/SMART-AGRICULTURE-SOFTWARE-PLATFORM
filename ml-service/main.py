from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import io
import os
import sys

# Ensure current dir is in sys.path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from inference.predictor import MLPredictor

app = FastAPI(
    title="Smart Agriculture AI & ML Microservice",
    description="Dedicated Machine Learning and Computer Vision inference microservice for Smart Agriculture Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

predictor = MLPredictor()

class CropRecommendRequest(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    temperature: float
    humidity: float
    soil_ph: float
    rainfall: float
    top_k: Optional[int] = 3

class YieldPredictRequest(BaseModel):
    crop: str
    farm_size: float
    rainfall: float
    temperature: float
    humidity: float
    nitrogen: float
    phosphorus: float
    potassium: float
    previous_yield: Optional[float] = 15.0

@app.get("/")
def health_check():
    return {
        "status": "UP",
        "service": "Smart Agriculture ML Service",
        "models_loaded": {
            "crop_recommendation": True,
            "crop_yield_prediction": True,
            "disease_vision_classification": True
        }
    }

@app.post("/api/ml/crop-recommendation")
def recommend_crops(req: CropRecommendRequest):
    try:
        recommendations = predictor.predict_crops(
            n=req.nitrogen,
            p=req.phosphorus,
            k=req.potassium,
            temp=req.temperature,
            humidity=req.humidity,
            ph=req.soil_ph,
            rainfall=req.rainfall,
            top_k=req.top_k or 3
        )
        return {
            "success": True,
            "recommendations": recommendations,
            "input_parameters": req.dict()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/yield-prediction")
def predict_yield(req: YieldPredictRequest):
    try:
        prediction = predictor.predict_yield(
            crop=req.crop,
            farm_size=req.farm_size,
            rainfall=req.rainfall,
            temp=req.temperature,
            humidity=req.humidity,
            n=req.nitrogen,
            p=req.phosphorus,
            k=req.potassium,
            prev_yield=req.previous_yield or 15.0
        )
        return {
            "success": True,
            "crop": req.crop,
            "farm_size_acres": req.farm_size,
            "prediction": prediction
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ml/disease-classification")
async def classify_crop_disease(
    crop_hint: Optional[str] = Form("Tomato"),
    image: UploadFile = File(...)
):
    try:
        allowed_extensions = {".jpg", ".jpeg", ".png", ".webp"}
        ext = os.path.splitext(image.filename)[1].lower()
        if ext not in allowed_extensions:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid file type '{ext}'. Only JPG, JPEG, PNG, WEBP are accepted."
            )

        contents = await image.read()
        if len(contents) > 15 * 1024 * 1024:
            raise HTTPException(status_code=400, detail="File size exceeds maximum permitted limit (15 MB).")

        result = predictor.predict_disease_from_bytes(contents, crop_hint=crop_hint)
        return {
            "success": True,
            "filename": image.filename,
            "result": result
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Inference error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=False)
