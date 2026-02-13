import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="bg-white border-b border-stone-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-xl font-semibold text-farm-700">Smart Crop Traceability</Link>
            {user && (
              <>
                <Link to="/dashboard" className="text-stone-600 hover:text-farm-600">Dashboard</Link>
                {['farmer', 'admin'].includes(user.role) && <Link to="/crops/register" className="text-stone-600 hover:text-farm-600">Register Crop</Link>}
                <Link to="/scan" className="text-stone-600 hover:text-farm-600">Scan QR</Link>
              </>
            )}
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-sm text-stone-500">{user.name} ({user.role})</span>
                <button onClick={handleLogout} className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-sm">Login</Link>
                <Link to="/signup" className="px-3 py-1.5 rounded-lg bg-farm-600 text-white hover:bg-farm-700 text-sm">Sign up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}