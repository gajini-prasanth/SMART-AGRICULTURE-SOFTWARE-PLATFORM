import React, { useState } from 'react';
import { BarChart3, TrendingUp, Sparkles, RefreshCw, CheckCircle, Info } from 'lucide-react';
import { advisoryService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function YieldPrediction() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    crop: 'Tomato',
    location: 'Anand, Gujarat',
    farmSizeAcres: 4.5,
    soilType: 'Loamy',
    rainfall: 820.0,
    temperature: 28.0,
    humidity: 70.0,
    fertilizerUsed: 'NPK + Compost',
    previousYield: 16.5,
    season: 'Kharif'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const farmerId = user?.farmerId || 1;
      const res = await advisoryService.predictYield(farmerId, formData);
      setResult(res.data);
    } catch (err) {
      alert("Yield prediction error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
          ML-Based Crop Harvest Yield Predictor
        </h1>
        <p style={{ fontSize: '13.5px', color: '#64748b' }}>
          Gradient Boosting Regression model forecasting expected crop harvest tonnage and confidence intervals
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '28px' }}>
        {/* Form Inputs */}
        <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <form onSubmit={handlePredict} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Target Crop</label>
                <select
                  name="crop"
                  value={formData.crop}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Tomato">Tomato</option>
                  <option value="Rice">Rice (Paddy)</option>
                  <option value="Wheat">Wheat</option>
                  <option value="Cotton">Cotton</option>
                  <option value="Maize">Maize</option>
                  <option value="Groundnut">Groundnut</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Farm Size (Acres)</label>
                <input
                  type="number"
                  step="0.1"
                  name="farmSizeAcres"
                  value={formData.farmSizeAcres}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Location / Region</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Season</label>
                <select
                  name="season"
                  value={formData.season}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Kharif">Kharif</option>
                  <option value="Rabi">Rabi</option>
                  <option value="Zaid">Zaid</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Rainfall (mm)</label>
                <input
                  type="number"
                  name="rainfall"
                  value={formData.rainfall}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Avg Temp (°C)</label>
                <input
                  type="number"
                  step="0.5"
                  name="temperature"
                  value={formData.temperature}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Past Yield (Q/Ac)</label>
                <input
                  type="number"
                  step="0.5"
                  name="previousYield"
                  value={formData.previousYield}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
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
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <BarChart3 size={18} />}
              {loading ? 'Evaluating Model Regression...' : 'Predict Harvest Production'}
            </button>
          </form>
        </div>

        {/* Prediction Results */}
        <div>
          {result ? (
            <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <TrendingUp size={24} color="#16a34a" />
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  Harvest Forecast Results
                </h2>
              </div>

              {/* Big Metrics */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                <div style={{ background: '#f0fdf4', padding: '18px', borderRadius: '14px', border: '1px solid #86efac' }}>
                  <div style={{ fontSize: '12px', color: '#166534', fontWeight: 700 }}>ESTIMATED YIELD / ACRE</div>
                  <div style={{ fontSize: '28px', fontWeight: 800, color: '#15803d', marginTop: '6px' }}>
                    {result.estimatedYieldPerAcre}
                  </div>
                  <div style={{ fontSize: '11px', color: '#166534' }}>Quintals / Acre</div>
                </div>

                <div style={{ background: '#eff6ff', padding: '18px', borderRadius: '14px', border: '1px solid #93c5fd' }}>
                  <div style={{ fontSize: '12px', color: '#1d4ed8', fontWeight: 700 }}>TOTAL EXPECTED PRODUCTION</div>
                  <div style={{ fontSize: '28px', fontWeight: 800, color: '#1e40af', marginTop: '6px' }}>
                    {result.totalExpectedProduction}
                  </div>
                  <div style={{ fontSize: '11px', color: '#1d4ed8' }}>Quintals ({formData.farmSizeAcres} Acres)</div>
                </div>
              </div>

              <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '16px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>CONFIDENCE UNCERTAINTY RANGE</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', marginTop: '2px' }}>
                  {result.confidenceInterval}
                </div>
              </div>

              {/* Influencing factors */}
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
                  KEY DRIVING AGRONOMIC INFLUENCES:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {result.influencingFactors?.map((f, i) => (
                    <div key={i} style={{ fontSize: '12.5px', color: '#475569', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#16a34a' }}></span>
                      {f}
                    </div>
                  ))}
                </div>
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
              <BarChart3 size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#334155' }}>Awaiting Farm Parameters</h3>
              <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '340px', marginTop: '6px' }}>
                Provide land size and environmental estimates to run Gradient Boosting yield prediction.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
