import { useState, useEffect } from 'react';
import { crops } from '../api/client';
import Layout from '../components/Layout';
import CropCard from '../components/CropCard';

export default function FarmerDashboard() {
  const [cropList, setCropList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    crops.list()
      .then(({ data }) => setCropList(data.crops || []))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load crops'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-stone-800 mb-6">My crop batches</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      {loading ? <div className="animate-pulse h-32 bg-stone-200 rounded-xl" /> : cropList.length === 0 ? <p className="text-stone-500">No crops yet. <a href="/crops/register" className="text-farm-600 hover:underline">Register one</a>.</p> : <div className="grid gap-4 md:grid-cols-2">{cropList.map((c) => <CropCard key={c._id} crop={c} />)}</div>}
    </Layout>
  );
}