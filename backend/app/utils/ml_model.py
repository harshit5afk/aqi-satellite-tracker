import numpy as np

class CNNLSTMAQIPredictor:
    """Simulates a CNN-LSTM deep learning architecture trained on satellite + ground data."""
    
    def __init__(self):
        # Simulated layer weights
        self.cnn_spatial_weights = np.array([0.35, 0.25, 0.20, 0.10, 0.10]) # [AOD, NO2, HCHO, SO2, CO]
        self.lstm_temporal_factor = 1.15 # Accounts for multi-day accumulation
        
    def predict_surface_aqi(self, grid_point):
        """Maps satellite columnar parameters to surface concentration & calculates AQI (0-500 scale)."""
        aod = grid_point["aod"]
        no2 = grid_point["no2"]
        hcho = grid_point["hcho"]
        fire = grid_point["fire_count"]
        wind = grid_point["wind_speed"]
        
        # CNN Spatial Feature Extraction (combining optical depth & gas columns)
        raw_surface_pm25 = (aod * 180.0) + (no2 * 12.0) + (fire * 0.8)
        
        # Dispersion effect by wind speed (Stagnant wind = higher surface accumulation)
        dispersion_factor = 1.0 / (1.0 + 0.15 * wind)
        
        # LSTM Temporal Memory simulation
        surface_pm25 = raw_surface_pm25 * dispersion_factor * self.lstm_temporal_factor
        
        # Convert PM2.5 (ug/m3) to standard Indian AQI Category (0-500)
        aqi_val = self._pm25_to_aqi(surface_pm25)
        
        category, color = self._get_aqi_category(aqi_val)
        
        return {
            "surface_pm25_est": round(float(surface_pm25), 1),
            "surface_aqi": int(aqi_val),
            "aqi_category": category,
            "category_color": color
        }
        
    def _pm25_to_aqi(self, pm25):
        """Standard CPCB linear breakpoint mapping for PM2.5 -> AQI."""
        if pm25 <= 30:
            return (50 / 30) * pm25
        elif pm25 <= 60:
            return 50 + (50 / 30) * (pm25 - 30)
        elif pm25 <= 90:
            return 100 + (100 / 30) * (pm25 - 60)
        elif pm25 <= 120:
            return 200 + (100 / 30) * (pm25 - 90)
        elif pm25 <= 250:
            return 300 + (100 / 130) * (pm25 - 120)
        else:
            return min(500, 400 + (100 / 130) * (pm25 - 250))
            
    def _get_aqi_category(self, aqi):
        if aqi <= 50:
            return "Good", "#10B981" # Green
        elif aqi <= 100:
            return "Satisfactory", "#84CC16" # Light Green
        elif aqi <= 200:
            return "Moderate", "#F59E0B" # Yellow
        elif aqi <= 300:
            return "Poor", "#F97316" # Orange
        elif aqi <= 400:
            return "Very Poor", "#EF4444" # Red
        else:
            return "Severe", "#881337" # Dark Maroon

model = CNNLSTMAQIPredictor()
