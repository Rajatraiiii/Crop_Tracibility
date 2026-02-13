import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import FarmerDashboard from './pages/FarmerDashboard';
import RegisterCrop from './pages/RegisterCrop';
import CropDetail from './pages/CropDetail';
import VerifyCrop from './pages/VerifyCrop';
import BuyerScan from './pages/BuyerScan';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/login" element={<Layout><Login /></Layout>} />
      <Route path="/signup" element={<Layout><Signup /></Layout>} />
      <Route path="/scan" element={<Layout><BuyerScan /></Layout>} />
      <Route path="/verify/:cropId" element={<Layout><VerifyCrop /></Layout>} />
      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['farmer', 'admin']}><Layout><FarmerDashboard /></Layout></ProtectedRoute>} />
      <Route path="/crops/register" element={<ProtectedRoute allowedRoles={['farmer', 'admin']}><Layout><RegisterCrop /></Layout></ProtectedRoute>} />
      <Route path="/crops/:cropId" element={<ProtectedRoute><Layout><CropDetail /></Layout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;