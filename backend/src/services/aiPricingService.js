const config = require('../config/env');

const fetchAIPrice = async (cropType, temperature, humidity, moisture) => {
  try {
    const res = await fetch(config.aiPricingApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        crop_type: cropType,
        temperature,
        humidity,
        moisture,
      }),
    });
    if (!res.ok) throw new Error('AI API error');
    const data = await res.json();
    return data.price ?? data.predicted_price ?? null;
  } catch (err) {
    console.error('AI Pricing API error:', err.message);
    return null;
  }
};

module.exports = { fetchAIPrice };