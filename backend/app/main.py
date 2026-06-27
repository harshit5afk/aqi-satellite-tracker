from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import router as api_router

app = FastAPI(
    title="Surface AQI & HCHO Hotspot API",
    description="Backend service for Satellite Data Processing (Sentinel-5P, INSAT, ERA5, MODIS) and CNN-LSTM Surface AQI Prediction over India.",
    version="1.0.0"
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Surface AQI & HCHO Satellite Tracker API is active."}
