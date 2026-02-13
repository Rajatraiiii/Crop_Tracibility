"""
Flask API for fair price prediction.
POST /predict -> { "crop_type", "temperature", "humidity", "moisture" } -> { "price": number }
"""
import os
from flask import Flask, request, jsonify
from flask_cors import CORS

from model import load_model, predict

app = Flask(__name__)
CORS(app)

# Load model at startup (or on first request)
_model_payload = None

def get_model():
    global _model_payload
    if _model_payload is None:
        _model_payload = load_model()
    return _model_payload

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})

@app.route("/predict", methods=["POST"])
def predict_route():
    try:
        data = request.get_json() or {}
        crop_type = str(data.get("crop_type", "wheat")).strip().lower()
        temperature = float(data.get("temperature", 25))
        humidity = float(data.get("humidity", 60))
        moisture = float(data.get("moisture", 40))
    except (TypeError, ValueError) as e:
        return jsonify({"error": "Invalid input", "detail": str(e)}), 400

    try:
        payload = get_model()
        price = predict(crop_type, temperature, humidity, moisture)
        return jsonify({"price": price})
    except Exception as e:
        return jsonify({"error": "Prediction failed", "detail": str(e)}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    app.run(host="0.0.0.0", port=port, debug=True)