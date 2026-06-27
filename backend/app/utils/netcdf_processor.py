import os
import numpy as np
import pandas as pd
import xarray as xr

# Bounding box for India
LATS = np.linspace(8.0, 37.0, 30)
LONS = np.linspace(68.0, 98.0, 30)

def generate_synthetic_dataset(date_str="2026-11-01"):
    """Generates a synthetic netCDF4-compatible xarray Dataset for India atmospheric grid."""
    np.random.seed(int(pd.to_datetime(date_str).timestamp()) % 100000)
    
    n_lat = len(LATS)
    n_lon = len(LONS)
    
    # Create lat/lon meshgrid
    lon_grid, lat_grid = np.meshgrid(LONS, LATS)
    
    # Base spatial patterns (Hotspot around Punjab/Haryana: lat 29-31, lon 74-77)
    dist_punjab = np.sqrt((lat_grid - 30.5)**2 + (lon_grid - 75.5)**2)
    stubble_burning_factor = np.exp(-dist_punjab / 2.5) * 4.5
    
    # Base urban hotspot (Indo-Gangetic Plain: Delhi/UP)
    dist_igp = np.sqrt((lat_grid - 28.6)**2 + (lon_grid - 77.2)**2)
    igp_factor = np.exp(-dist_igp / 3.0) * 3.0
    
    # HCHO (mol/m^2) with biomass burning spikes
    hcho_data = (1.5 + stubble_burning_factor * 2.2 + np.random.normal(0, 0.3, (n_lat, n_lon))) * 1e-4
    hcho_data = np.clip(hcho_data, 0.5e-4, 15e-4)
    
    # NO2, SO2, CO, O3 columns
    no2_data = (2.0 + igp_factor * 1.8 + np.random.normal(0, 0.4, (n_lat, n_lon))) * 1e-4
    so2_data = (0.8 + np.random.normal(0, 0.2, (n_lat, n_lon))) * 1e-4
    co_data = (0.03 + stubble_burning_factor * 0.02 + np.random.normal(0, 0.005, (n_lat, n_lon)))
    o3_data = (0.12 + np.random.normal(0, 0.01, (n_lat, n_lon)))
    
    # INSAT-3D AOD (0 to 1 scale)
    aod_data = np.clip(0.2 + stubble_burning_factor * 0.25 + igp_factor * 0.15 + np.random.normal(0, 0.05, (n_lat, n_lon)), 0.05, 1.2)
    
    # ERA5 Wind components (u10, v10 in m/s) - North-westerly wind towards NW India
    u10_data = 3.5 + np.random.normal(0, 1.0, (n_lat, n_lon))
    v10_data = -2.0 + np.random.normal(0, 0.8, (n_lat, n_lon))
    
    # ERA5 Temperature (K)
    t2m_data = 295.0 - (lat_grid - 20) * 0.5 + np.random.normal(0, 1.0, (n_lat, n_lon))
    
    # MODIS/VIIRS Fire Counts
    fire_counts = np.round(np.clip(stubble_burning_factor * 45 + np.random.poisson(2, (n_lat, n_lon)), 0, 300)).astype(int)

    ds = xr.Dataset(
        data_vars=dict(
            hcho=(["lat", "lon"], hcho_data),
            no2=(["lat", "lon"], no2_data),
            so2=(["lat", "lon"], so2_data),
            co=(["lat", "lon"], co_data),
            o3=(["lat", "lon"], o3_data),
            aod=(["lat", "lon"], aod_data),
            u10=(["lat", "lon"], u10_data),
            v10=(["lat", "lon"], v10_data),
            t2m=(["lat", "lon"], t2m_data),
            fire_count=(["lat", "lon"], fire_counts),
        ),
        coords=dict(
            lat=LATS,
            lon=LONS,
            time=pd.to_datetime(date_str),
        ),
        attrs=dict(description="Synthetic Satellite Atmospheric Data for India Surface AQI & HCHO Hotspot Tracking"),
    )
    return ds

def get_processed_grid(date_str="2026-11-01"):
    """Loads or generates xarray dataset and returns dictionary formatted for FastAPI JSON response."""
    ds = generate_synthetic_dataset(date_str)
    
    grid_points = []
    hotspots = []
    
    lats = ds.coords["lat"].values
    lons = ds.coords["lon"].values
    
    for i, lat in enumerate(lats):
        for j, lon in enumerate(lons):
            hcho_val = float(ds["hcho"].values[i, j])
            no2_val = float(ds["no2"].values[i, j])
            aod_val = float(ds["aod"].values[i, j])
            fire_val = int(ds["fire_count"].values[i, j])
            u_val = float(ds["u10"].values[i, j])
            v_val = float(ds["v10"].values[i, j])
            
            point = {
                "lat": round(float(lat), 3),
                "lon": round(float(lon), 3),
                "hcho": round(hcho_val * 1e4, 3), # Scale for UI display
                "no2": round(no2_val * 1e4, 3),
                "aod": round(aod_val, 3),
                "fire_count": fire_val,
                "wind_speed": round(float(np.sqrt(u_val**2 + v_val**2)), 2),
                "wind_dir": round(float(np.degrees(np.arctan2(v_val, u_val))) % 360, 1)
            }
            grid_points.append(point)
            
            # Hotspot threshold check for HCHO & Stubble burning
            if hcho_val > 4.5e-4 or fire_val > 50:
                hotspots.append({
                    "lat": round(float(lat), 3),
                    "lon": round(float(lon), 3),
                    "intensity": "CRITICAL" if fire_val > 120 else "HIGH",
                    "hcho_level": round(hcho_val * 1e4, 2),
                    "fire_count": fire_val,
                    "region": "Punjab/Haryana Biomass Zone" if 28.5 <= lat <= 32.5 and 74.0 <= lon <= 77.5 else "Industrial Hotspot"
                })
                
    return {
        "date": date_str,
        "total_points": len(grid_points),
        "hotspot_count": len(hotspots),
        "grid": grid_points,
        "hotspots": hotspots
    }
