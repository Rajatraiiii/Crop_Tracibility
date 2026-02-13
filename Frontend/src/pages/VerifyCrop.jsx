import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { crops } from '../api/client';
import Layout from '../components/Layout';
import BlockchainBadge from '../components/BlockchainBadge';
import SensorCharts from '../components/SensorCharts';

export default function VerifyCrop() {
  const { cropId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    crops.verify(cropId)
      .then(({ data: res }) => setData(res))
      .catch((err) => setError(err.response?.data?.message || 'Crop not found'))
      .finally(() => setLoading(false));
  }, [cropId]);

  if (loading) return <Layout><div className="animate-pulse h-64 bg-stone-200 rounded-xl" /></Layout>;
  if (error || !data?.crop) return <Layout><p className="text-red-600">{error || 'Crop not found'}</p></Layout>;

  const { crop, sensorHistory, blockchainVerification } = data;
  const farmer = crop.farmerId;

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-stone-800">Crop verification</h1>
        <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-sm">
          <p className="font-mono text-farm-700 font-semibold text-lg">{crop.cropId}</p>
          <p className="text-stone-600 capitalize">{crop.cropType} · {new Date(crop.harvestDate).toLocaleDateString()}</p>
          <p className="text-stone-500">{crop.location} · {crop.quantity} {crop.unit}</p>
          <BlockchainBadge verified={crop.blockchainVerified} />
          {crop.aiRecommendedPrice != null && <p className="mt-2 text-farm-700 font-semibold">AI fair price: ₹{crop.aiRecommendedPrice?.toFixed(2)}/{crop.unit}</p>}
        </div>
        <div className="bg-white rounded-xl border border-stone-200 p-6">
          <h2 className="text-lg font-semibold text-stone-800 mb-2">Farmer</h2>
          <p className="font-medium">{farmer?.name}</p>
          <p className="text-stone-500 text-sm">{farmer?.email}</p>
          {farmer?.phone && <p className="text-stone-500 text-sm">{farmer.phone}</p>}
          {farmer?.address && <p className="text-stone-500 text-sm">{farmer.address}</p>}
        </div>
        <div className="bg-white rounded-xl border border-stone-200 p-6">
          <h2 className="text-lg font-semibold text-stone-800 mb-4">Sensor history</h2>
          <SensorCharts data={sensorHistory} />
        </div>
      </div>
    </Layout>
  );
}