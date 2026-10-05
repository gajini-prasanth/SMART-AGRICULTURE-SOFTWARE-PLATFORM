import React, { useState } from 'react';
import { AuthProvider, useAuth } from './utils/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import FarmerDashboard from './pages/FarmerDashboard';
import FarmManagement from './pages/FarmManagement';
import CropRecommendation from './pages/CropRecommendation';
import DiseaseDetection from './pages/DiseaseDetection';
import WeatherAdvisory from './pages/WeatherAdvisory';
import MarketPrices from './pages/MarketPrices';
import FertilizerGuidance from './pages/FertilizerGuidance';
import YieldPrediction from './pages/YieldPrediction';
import GovernmentSchemes from './pages/GovernmentSchemes';
import ExpertConsultation from './pages/ExpertConsultation';
import AdminDashboard from './pages/AdminDashboard';
import Articles from './pages/Articles';

function AppContent() {
  const { isAuthenticated, user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!isAuthenticated) {
    return <Login onAuthSuccess={() => setActiveTab('dashboard')} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return user?.role === 'ROLE_ADMIN' ? (
          <AdminDashboard initialTab="overview" />
        ) : (
          <FarmerDashboard setActiveTab={setActiveTab} />
        );
      case 'farms':
        return <FarmManagement />;
      case 'crop-recommendation':
        return <CropRecommendation />;
      case 'disease-detection':
        return <DiseaseDetection />;
      case 'weather':
        return <WeatherAdvisory />;
      case 'market-prices':
      case 'admin-market':
      case 'market-trends':
        return <MarketPrices />;
      case 'fertilizer-guidance':
        return <FertilizerGuidance />;
      case 'yield-prediction':
        return <YieldPrediction />;
      case 'government-schemes':
        return <GovernmentSchemes />;
      case 'expert-consultation':
      case 'expert-queries':
      case 'expert-dashboard':
        return <ExpertConsultation />;
      case 'admin-dashboard':
        return <AdminDashboard initialTab="overview" />;
      case 'admin-users':
        return <AdminDashboard initialTab="users" />;
      case 'admin-roles':
        return <AdminDashboard initialTab="roles" />;
      case 'admin-audit':
        return <AdminDashboard initialTab="audit" />;
      case 'admin-settings':
      case 'admin-config':
        return <AdminDashboard initialTab="settings" />;
      case 'articles':
        return <Articles />;
      default:
        return <FarmerDashboard setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
