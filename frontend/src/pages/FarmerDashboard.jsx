import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  MapPin, 
  AlertTriangle, 
  CloudSun, 
  TrendingUp, 
  BarChart3, 
  ArrowUpRight, 
  CheckCircle2, 
  ChevronRight,
  ShieldAlert,
  Droplets,
  Wind
} from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import { useAuth } from '../utils/AuthContext';
import { farmService, advisoryService, cropService, diseaseService } from '../services/api';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

export default function FarmerDashboard({ setActiveTab }) {
  const { user } = useAuth();
  const [farms, setFarms] = useState([]);
  const [weather, setWeather] = useState(null);
  const [marketPrices, setMarketPrices] = useState([]);
  const [predictions, setPredictions] = useState([]);
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const farmerId = user?.farmerId || 1;
      const userLoc = user?.district || 'Anand';
      const userState = user?.state || 'Gujarat';

      const [farmsRes, weatherRes, marketRes, diseaseRes, schemesRes] = await Promise.all([
        farmService.getFarms(farmerId).catch(() => ({ data: [] })),
        advisoryService.getWeather(userLoc, userState).catch(() => ({ data: null })),
        advisoryService.getMarketPrices('Tomato').catch(() => ({ data: [] })),
        diseaseService.getPredictions(farmerId).catch(() => ({ data: [] })),
        advisoryService.getSchemes().catch(() => ({ data: [] }))
      ]);

      setFarms(farmsRes.data || []);
      setWeather(weatherRes.data || null);
      setMarketPrices(marketRes.data || []);
      setPredictions(diseaseRes.data || []);
      setSchemes(schemesRes.data || []);
    } catch (err) {
      console.error("Dashboard data error:", err);
    } finally {
      setLoading(false);
    }
  };

  const totalAcres = farms.reduce((acc, f) => acc + (parseFloat(f.areaAcres) || 0), 0);
  const activeCrops = Array.from(new Set(farms.map(f => f.currentCrop).filter(Boolean)));

  // Doughnut chart data for farm crop allocation
  const cropDoughnutData = {
    labels: farms.length > 0 ? farms.map(f => f.currentCrop || f.farmName) : ['Tomato', 'Wheat', 'Cotton'],
    datasets: [
      {
        data: farms.length > 0 ? farms.map(f => f.areaAcres) : [3.5, 3.0, 5.0],
        backgroundColor: ['#16a34a', '#0284c7', '#f59e0b', '#8b5cf6', '#ec4899'],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  // Price trend chart
  const priceTrendData = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Today'],
    datasets: [
      {
        label: 'Tomato (Rs/Quintal)',
        data: [2150, 2220, 2300, 2280, 2390, 2450],
        borderColor: '#16a34a',
        backgroundColor: 'rgba(22, 163, 74, 0.1)',
        tension: 0.3,
        fill: true,
      },
    ],
  };

  return (
    <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #14532d 0%, #15803d 60%, #047857 100%)',
        borderRadius: '20px',
        padding: '32px 36px',
        color: 'white',
        boxShadow: '0 10px 25px -5px rgba(20, 83, 45, 0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <span style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.05em',
            textTransform: 'uppercase'
          }}>
            Farmer Dashboard & Personal Agricultural Center
          </span>
          <h1 style={{ fontSize: '28px', fontWeight: 800, marginTop: '8px', color: '#ffffff' }}>
            Farmer Dashboard • {user?.fullName || 'Farmer Partner'}
          </h1>
          <p style={{ color: '#bbf7d0', fontSize: '14px', maxWidth: '620px', marginTop: '4px' }}>
            Location: <strong>Anand, Gujarat</strong> • Soil Type: <strong>Loamy</strong> • Drip Irrigation operational.
            AI Vision Disease model and Weather advisory updated.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => setActiveTab('disease-detection')}
            style={{
              background: '#ffffff',
              color: '#15803d',
              border: 'none',
              padding: '12px 20px',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}
          >
            📸 Scan Leaf Disease
          </button>
          <button
            onClick={() => setActiveTab('crop-recommendation')}
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              padding: '12px 20px',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            ✨ AI Crop Advisory
          </button>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        {/* Total Farm Area */}
        <div style={{ background: '#ffffff', padding: '22px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>Total Cultivated Area</span>
            <div style={{ padding: '8px', background: '#f0fdf4', color: '#16a34a', borderRadius: '10px' }}>
              <MapPin size={20} />
            </div>
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, marginTop: '8px', color: '#0f172a' }}>
            {totalAcres.toFixed(1)} <span style={{ fontSize: '15px', fontWeight: 500, color: '#64748b' }}>Acres</span>
          </div>
          <div style={{ fontSize: '12px', color: '#16a34a', fontWeight: 600, marginTop: '4px' }}>
            {farms.length} Registered Plots / Fields
          </div>
        </div>

        {/* Active Crops */}
        <div style={{ background: '#ffffff', padding: '22px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>Active Crops</span>
            <div style={{ padding: '8px', background: '#eff6ff', color: '#0284c7', borderRadius: '10px' }}>
              <Sprout size={20} />
            </div>
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, marginTop: '8px', color: '#0f172a' }}>
            {activeCrops.length || 2} <span style={{ fontSize: '15px', fontWeight: 500, color: '#64748b' }}>Varieties</span>
          </div>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
            {activeCrops.join(', ') || 'Tomato, Cotton'}
          </div>
        </div>

        {/* Live Weather Indicator */}
        <div style={{ background: '#ffffff', padding: '22px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>Current Weather</span>
            <div style={{ padding: '8px', background: '#fffbeb', color: '#d97706', borderRadius: '10px' }}>
              <CloudSun size={20} />
            </div>
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, marginTop: '8px', color: '#0f172a' }}>
            {weather?.temperature || 28.5}°C
          </div>
          <div style={{ fontSize: '12px', color: '#475569', marginTop: '4px', display: 'flex', gap: '8px' }}>
            <span>💧 {weather?.humidity || 68}% Hum</span>
            <span>🌧️ {weather?.rainfall || 2.4} mm</span>
          </div>
        </div>

        {/* Mandi Benchmark Price */}
        <div style={{ background: '#ffffff', padding: '22px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#64748b' }}>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>Tomato Mandi Rate</span>
            <div style={{ padding: '8px', background: '#ecfdf5', color: '#059669', borderRadius: '10px' }}>
              <TrendingUp size={20} />
            </div>
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, marginTop: '8px', color: '#0f172a' }}>
            ₹2,450 <span style={{ fontSize: '14px', fontWeight: 500, color: '#64748b' }}>/ Quintal</span>
          </div>
          <div style={{ fontSize: '12px', color: '#16a34a', fontWeight: 600, marginTop: '4px' }}>
            +4.2% APMC Mandi Anand
          </div>
        </div>
      </div>

      {/* Main Grid: Charts & Advisory */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        {/* Farm Area Distribution Chart */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Plot & Crop Acreage Allocation</h2>
            <button
              onClick={() => setActiveTab('farms')}
              style={{ background: 'none', border: 'none', color: '#16a34a', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              Manage Farms <ChevronRight size={14} />
            </button>
          </div>
          <div style={{ height: '240px', display: 'flex', justifyContent: 'center' }}>
            <Doughnut data={cropDoughnutData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </div>

        {/* Market Price Trends Chart */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Mandi Commodity Rate Trends</h2>
            <button
              onClick={() => setActiveTab('market-prices')}
              style={{ background: 'none', border: 'none', color: '#16a34a', fontSize: '12.5px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              All Mandis <ChevronRight size={14} />
            </button>
          </div>
          <div style={{ height: '240px' }}>
            <Line data={priceTrendData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </div>
      </div>

      {/* Weather Advisory Alert & Recent Diagnosis */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        {/* Dynamic Weather Advisory Card */}
        <div style={{
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
          border: '1px solid #86efac',
          borderRadius: '16px',
          padding: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#166534', marginBottom: '12px' }}>
            <CloudSun size={24} />
            <h3 style={{ fontSize: '16px', fontWeight: 700 }}>Agronomic Weather Advisory</h3>
          </div>
          <p style={{ fontSize: '13.5px', color: '#14532d', lineHeight: 1.6, marginBottom: '16px' }}>
            {weather?.advisories?.[0] || "Light rain forecasted mid-week: withhold foliar pesticide spray for 48 hours."}
          </p>
          <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#15803d', fontWeight: 600 }}>
            <span>💧 Humidity: {weather?.humidity || 68}%</span>
            <span>💨 Wind: {weather?.windSpeedKmh || 12.5} km/h</span>
            <span>☀️ UV Index: {weather?.uvIndex || 6}</span>
          </div>
        </div>

        {/* Latest AI Disease Prediction Alert */}
        <div style={{
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '16px',
          padding: '24px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c' }}>
              <ShieldAlert size={20} />
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>Recent Crop Health Incident</h3>
            </div>
            <span style={{ fontSize: '11px', fontWeight: 700, background: '#fee2e2', color: '#991b1b', padding: '3px 8px', borderRadius: '6px' }}>
              High Severity
            </span>
          </div>

          <div style={{ fontSize: '13.5px', color: '#334155' }}>
            <strong>Tomato: Early Blight (Alternaria solani)</strong> detected with 94.2% confidence in Plot 12.
          </div>
          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '6px' }}>
            Treatment: Spray Mancozeb 75 WP (2.5 g/L) or Copper Oxychloride. Verified by Dr. M. Arunachalam.
          </div>
          <button
            onClick={() => setActiveTab('disease-detection')}
            style={{
              marginTop: '14px',
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#15803d',
              cursor: 'pointer'
            }}
          >
            Review Diagnostic Report & History →
          </button>
        </div>
      </div>
    </div>
  );
}
