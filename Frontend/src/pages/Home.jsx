import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();
  return (
    <div className="text-center py-16">
      <h1 className="text-4xl font-bold text-stone-800 mb-2">Smart Crop Traceability</h1>
      <p className="text-stone-600 mb-8 max-w-xl mx-auto">Track crop batches from farm to buyer with IoT, blockchain, and fair AI pricing.</p>
      {user ? (
        <Link to={user.role === 'buyer' ? '/scan' : '/dashboard'} className="inline-block px-6 py-3 rounded-lg bg-farm-600 text-white font-medium hover:bg-farm-700">Go to {user.role === 'buyer' ? 'Scan' : 'Dashboard'}</Link>
      ) : (
        <div className="flex gap-4 justify-center">
          <Link to="/login" className="px-6 py-3 rounded-lg bg-stone-200 hover:bg-stone-300 font-medium">Login</Link>
          <Link to="/signup" className="px-6 py-3 rounded-lg bg-farm-600 text-white font-medium hover:bg-farm-700">Sign up</Link>
        </div>
      )}
    </div>
  );
}