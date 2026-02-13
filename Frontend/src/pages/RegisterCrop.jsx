import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { crops } from '../api/client';
import Layout from '../components/Layout';

export default function RegisterCrop() {
  const [cropType, setCropType] = useState('wheat');
  const [harvestDate, setHarvestDate] = useState('');
  const [location, setLocation] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('kg');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await crops.create({
        cropType,
        harvestDate: harvestDate || new Date().toISOString().slice(0, 10),
        location,
        quantity: quantity ? parseFloat(quantity) : undefined,
        unit,
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register crop');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold text-stone-800 mb-6">Register new crop batch</h1>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Crop type</label>
          <select value={cropType} onChange={(e) => setCropType(e.target.value)} className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-farm-500">
            <option value="wheat">Wheat</option>
            <option value="rice">Rice</option>
            <option value="corn">Corn</option>
            <option value="cotton">Cotton</option>
            <option value="sugarcane">Sugarcane</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Harvest date</label>
          <input type="date" value={harvestDate} onChange={(e) => setHarvestDate(e.target.value)} required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-farm-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Location</label>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Village, District, State" required className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-farm-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Quantity</label>
            <input type="number" step="0.01" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="0" className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-farm-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Unit</label>
            <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-farm-500">
              <option value="kg">kg</option>
              <option value="quintal">Quintal</option>
              <option value="ton">Ton</option>
            </select>
          </div>
        </div>
        <button type="submit" disabled={loading} className="px-6 py-2.5 rounded-lg bg-farm-600 text-white font-medium hover:bg-farm-700 disabled:opacity-50">Register & get QR</button>
      </form>
    </Layout>
  );
}