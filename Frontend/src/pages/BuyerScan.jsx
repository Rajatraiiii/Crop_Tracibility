import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

export default function BuyerScan() {
  const [cropId, setCropId] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = cropId.trim().toUpperCase();
    if (id) navigate(`/verify/${id}`);
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto mt-12">
        <h1 className="text-2xl font-bold text-stone-800 mb-2">Verify crop</h1>
        <p className="text-stone-500 mb-6">Enter Crop ID (e.g. CROP-XXXXXXXX) or scan QR to open verification page.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" value={cropId} onChange={(e) => setCropId(e.target.value)} placeholder="CROP-XXXXXXXX" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-farm-500 font-mono" />
          <button type="submit" className="w-full py-2.5 rounded-lg bg-farm-600 text-white font-medium hover:bg-farm-700">View verification</button>
        </form>
      </div>
    </Layout>
  );
}