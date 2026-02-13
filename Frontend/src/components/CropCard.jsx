import { Link } from 'react-router-dom';
import QRDisplay from './QRDisplay';
import BlockchainBadge from './BlockchainBadge';

export default function CropCard({ crop }) {
  const verifyUrl = `${window.location.origin}/verify/${crop.cropId}`;
  return (
    <div className="bg-white rounded-xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-wrap gap-4 items-start justify-between">
        <div>
          <p className="font-mono text-farm-700 font-semibold">{crop.cropId}</p>
          <p className="text-stone-600 capitalize">{crop.cropType}</p>
          <p className="text-sm text-stone-500">{new Date(crop.harvestDate).toLocaleDateString()} · {crop.location}</p>
          {crop.aiRecommendedPrice != null && <p className="mt-1 text-farm-700 font-medium">AI price: ₹{crop.aiRecommendedPrice?.toFixed(2)}/{crop.unit}</p>}
          <BlockchainBadge verified={crop.blockchainVerified} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <QRDisplay value={verifyUrl} size={120} />
          <Link to={`/crops/${crop.cropId}`} className="text-sm text-farm-600 hover:underline">View details</Link>
        </div>
      </div>
    </div>
  );
}