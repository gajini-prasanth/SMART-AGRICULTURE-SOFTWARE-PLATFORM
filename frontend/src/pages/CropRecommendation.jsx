import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ChevronRight, Award, Sprout, Info, RefreshCw } from 'lucide-react';
import { cropService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function CropRecommendation() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    soilType: 'Loamy',
    soilPh: 6.5,
    nitrogen: 80,
    phosphorus: 45,
    potassium: 40,
    temperature: 26.5,
    humidity: 75.0,
    rainfall: 850.0,
    season: 'Kharif',
    farmSizeAcres: 5.0
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const farmerId = user?.farmerId || 1;
      const res = await cropService.recommendCrops(farmerId, formData);
      setResult(res.data);
    } catch (err) {
      alert("Crop recommendation error: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
          Intelligent Crop Recommendation System
        </h1>
        <p style={{ fontSize: '13.5px', color: '#64748b' }}>
          Machine learning multi-factor classifier matching NPK soil nutrients, pH, climatic temperature and rainfall to optimal crops
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '28px' }}>
        {/* Input Parameters Form */}
        <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '18px', color: '#166534', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={20} /> Agronomic & Soil Parameter Inputs
          </h2>

          <form onSubmit={handlePredict} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Soil Type</label>
                <select
                  name="soilType"
                  value={formData.soilType}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Loamy">Loamy Soil</option>
                  <option value="Clay Loam">Clay Loam</option>
                  <option value="Sandy Loam">Sandy Loam</option>
                  <option value="Black Cotton">Black Cotton Soil</option>
                  <option value="Alluvial">Alluvial Basin</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Soil pH (0 - 14)</label>
                <input
                  type="number"
                  step="0.1"
                  name="soilPh"
                  value={formData.soilPh}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>
            </div>

            {/* NPK Inputs */}
            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
                AVAILABLE MACRONUTRIENTS (kg / ha)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', color: '#64748b' }}>Nitrogen (N)</label>
                  <input
                    type="number"
                    name="nitrogen"
                    value={formData.nitrogen}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', color: '#64748b' }}>Phosphorus (P)</label>
                  <input
                    type="number"
                    name="phosphorus"
                    value={formData.phosphorus}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '11px', color: '#64748b' }}>Potassium (K)</label>
                  <input
                    type="number"
                    name="potassium"
                    value={formData.potassium}
                    onChange={handleChange}
                    required
                    style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>
            </div>

            {/* Climatic Inputs */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Temp (°C)</label>
                <input
                  type="number"
                  step="0.5"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Humidity (%)</label>
                <input
                  type="number"
                  name="humidity"
                  value={formData.humidity}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Rainfall (mm)</label>
                <input
                  type="number"
                  name="rainfall"
                  value={formData.rainfall}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Season</label>
                <select
                  name="season"
                  value={formData.season}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Kharif">Kharif (Monsoon)</option>
                  <option value="Rabi">Rabi (Winter)</option>
                  <option value="Zaid">Zaid (Summer)</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Farm Area (Acres)</label>
                <input
                  type="number"
                  step="0.5"
                  name="farmSizeAcres"
                  value={formData.farmSizeAcres}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '9px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: '10px',
                padding: '13px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                color: 'white',
                border: 'none',
                fontWeight: 700,
                fontSize: '14.5px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.3)'
              }}
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <Sparkles size={18} />}
              {loading ? 'Evaluating ML Model...' : 'Calculate Top Crop Matches'}
            </button>
          </form>
        </div>

        {/* Prediction Results Display */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {result ? (
            <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Award size={24} color="#16a34a" />
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  AI Model Recommendation Results
                </h2>
              </div>

              {/* Crop Matches List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {result.recommendations?.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 18px',
                      borderRadius: '12px',
                      background: idx === 0 ? '#f0fdf4' : '#f8fafc',
                      border: '1px solid',
                      borderColor: idx === 0 ? '#86efac' : '#e2e8f0'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: idx === 0 ? '#16a34a' : '#64748b',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: '13px'
                      }}>
                        {idx + 1}
                      </span>
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>{item.crop}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>
                          {idx === 0 ? 'Primary Optimal Recommendation' : 'Secondary Alternative Crop'}
                        </div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '18px', fontWeight: 800, color: idx === 0 ? '#16a34a' : '#334155' }}>
                        {item.confidence_score}%
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>Suitability Score</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendation Reasoning */}
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', marginBottom: '14px', border: '1px solid #e2e8f0' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                  Model Decision Reasoning:
                </h4>
                <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.6 }}>
                  {result.reasoning}
                </p>
              </div>

              {/* Agronomic Guidance */}
              <div style={{ background: '#ecfdf5', padding: '16px', borderRadius: '12px', border: '1px solid #a7f3d0' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#14532d', marginBottom: '6px' }}>
                  Field Guidance & Sowing Advice:
                </h4>
                <p style={{ fontSize: '13px', color: '#166534', lineHeight: 1.6 }}>
                  {result.farmingGuidance}
                </p>
              </div>
            </div>
          ) : (
            <div style={{
              background: '#ffffff',
              padding: '48px 24px',
              borderRadius: '20px',
              border: '1px dashed #cbd5e1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center'
            }}>
              <Sprout size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#334155' }}>Awaiting Soil Parameters</h3>
              <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '340px', marginTop: '6px' }}>
                Enter your soil chemical attributes and climatic factors on the left to run the Multi-class Random Forest recommendation model.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
