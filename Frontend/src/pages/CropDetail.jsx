import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { crops } from '../api/client';
import Layout from '../components/Layout';
import QRDisplay from '../components/QRDisplay';
import BlockchainBadge from '../components/BlockchainBadge';
import SensorCharts from '../components/SensorCharts';

export default function CropDetail() {
  const { cropId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    crops.get(cropId)
      .then(({ data: res }) => setData(res))
      .catch((err) => setError(err.response?.data?.message || 'Not found'))
      .finally(() => setLoading(false));
  }, [cropId]);

  if (loading) return <Layout><div className="animate-pulse h-64 bg-stone-200 rounded-xl" /></Layout>;
  if (error || !data?.crop) return <Layout><p className="text-red-600">{error || 'Crop not found'}</p></Layout>;

  const { crop, sensorHistory, blockchainVerification } = data;
  const verifyUrl = `${window.location.origin}/verify/${crop.cropId}`;

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-wrap gap-4 items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-stone-800 font-mono">{crop.cropId}</h1>
            <p className="text-stone-600 capitalize">{crop.cropType} · {new Date(crop.harvestDate).toLocaleDateString()}</p>
            <p className="text-stone-500">{crop.location}</p>
            <p className="mt-2">Quantity: {crop.quantity} {crop.unit}</p>
            {crop.aiRecommendedPrice != null && <p className="text-farm-700 font-semibold">AI recommended price: ₹{crop.aiRecommendedPrice?.toFixed(2)}/{crop.unit}</p>}
            <BlockchainBadge verified={crop.blockchainVerified} />
            {crop.blockchainTxHash && <p className="text-xs text-stone-400 font-mono mt-1">Tx: {crop.blockchainTxHash.slice(0, 18)}...</p>}
          </div>
          <QRDisplay value={verifyUrl} size={200} />
        </div>
        <div className="bg-white rounded-xl border border-stone-200 p-5">
          <h2 className="text-lg font-semibold text-stone-800 mb-4">Sensor history</h2>
          <SensorCharts data={sensorHistory} />
        </div>
      </div>
    </Layout>
  );
}