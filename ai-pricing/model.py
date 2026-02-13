"""
Price prediction model: crop_type, temperature, humidity, moisture -> price.
Uses LabelEncoding for crop_type and Ridge regression (or GradientBoosting).
"""
import os
import joblib
import numpy as np
import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import GradientBoostingRegressor

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "dummy_prices.csv")

def _ensure_dirs():
    os.makedirs(os.path.join(os.path.dirname(__file__), "data"), exist_ok=True)
    os.makedirs(MODEL_DIR, exist_ok=True)

def generate_dummy_data(path=DATA_PATH):
    """Generate realistic dummy training data if file missing."""
    _ensure_dirs()
    if os.path.isfile(path):
        return pd.read_csv(path)
    np.random.seed(42)
    crops = ["wheat", "rice", "corn", "cotton", "sugarcane"] * 200
    n = len(crops)
    temperature = np.clip(np.random.normal(28, 5, n), 15, 45)
    humidity = np.clip(np.random.normal(55, 15, n), 20, 95)
    moisture = np.clip(np.random.normal(45, 15, n), 10, 80)
    # Base price per crop (₹/kg) + effect of conditions
    base = {"wheat": 22, "rice": 28, "corn": 20, "cotton": 55, "sugarcane": 5}
    price = np.array([base[c] for c in crops])
    price += 0.3 * (temperature - 28) + 0.2 * (humidity - 55) + 0.1 * (moisture - 45)
    price += np.random.normal(0, 3, n)
    price = np.clip(price, 2, 120)
    df = pd.DataFrame({
        "crop_type": crops,
        "temperature": temperature,
        "humidity": humidity,
        "moisture": moisture,
        "price": np.round(price, 2),
    })
    df.to_csv(path, index=False)
    return df

def train_and_save():
    df = generate_dummy_data()
    X = df[["crop_type", "temperature", "humidity", "moisture"]].copy()
    y = df["price"]
    le = LabelEncoder()
    X["crop_type"] = le.fit_transform(X["crop_type"])
    model = GradientBoostingRegressor(n_estimators=100, max_depth=4, random_state=42)
    model.fit(X, y)
    joblib.dump({"model": model, "label_encoder": le}, os.path.join(MODEL_DIR, "price_model.joblib"))
    return model, le

def load_model():
    path = os.path.join(MODEL_DIR, "price_model.joblib")
    if not os.path.isfile(path):
        train_and_save()
    return joblib.load(path)

def predict(crop_type: str, temperature: float, humidity: float, moisture: float) -> float:
    payload = joblib.load(os.path.join(MODEL_DIR, "price_model.joblib"))
    model = payload["model"]
    le = payload["label_encoder"]
    # Handle unknown crop: map to "wheat" for encoding
    if crop_type not in le.classes_:
        crop_type = "wheat"
    x = np.array([[le.transform([crop_type])[0], temperature, humidity, moisture]])
    pred = model.predict(x)[0]
    return round(float(np.clip(pred, 1, 150)), 2)