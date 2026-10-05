import React, { useState } from 'react';
import { FlaskConical, CheckCircle2, AlertTriangle, Info, RefreshCw, ShieldCheck } from 'lucide-react';
import { advisoryService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function FertilizerGuidance() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const [formData, setFormData] = useState({
    crop: 'Tomato',
    soilType: 'Loamy',
    soilPh: 6.2,
    nitrogen: 45,
    phosphorus: 28,
    potassium: 35,
    growthStage: 'Vegetative Growth (Pre-flowering)'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCalculate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const farmerId = user?.farmerId || 1;
      const res = await advisoryService.getFertilizerGuidance(farmerId, formData);
      setResult(res.data);
    } catch (err) {
      alert("Fertilizer guidance error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
          Scientific Fertilizer Guidance & Soil Nutrient Diagnostic
        </h1>
        <p style={{ fontSize: '13.5px', color: '#64748b' }}>
          Calculates targeted NPK correction doses, application timing, and soil buffering precautions
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '28px' }}>
        {/* Fertilizer Input Form */}
        <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <form onSubmit={handleCalculate} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Growth Stage</label>
                <select
                  name="growthStage"
                  value={formData.growthStage}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Basal Land Preparation">Basal Land Preparation</option>
                  <option value="Vegetative Growth (Pre-flowering)">Vegetative Growth</option>
                  <option value="Flowering & Fruit/Grain Setting">Flowering & Fruit Setting</option>
                  <option value="Maturation">Maturation Stage</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Soil Type</label>
                <select
                  name="soilType"
                  value={formData.soilType}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Loamy">Loamy</option>
                  <option value="Clay Loam">Clay Loam</option>
                  <option value="Sandy Loam">Sandy Loam</option>
                  <option value="Black Cotton">Black Cotton</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Soil pH</label>
                <input
                  type="number"
                  step="0.1"
                  name="soilPh"
                  value={formData.soilPh}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>
            </div>

            {/* Current Soil Test NPK */}
            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
                CURRENT SOIL TEST NPK (kg / ha)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '11px', color: '#64748b' }}>N (Nitrogen)</label>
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
                  <label style={{ fontSize: '11px', color: '#64748b' }}>P (Phosphorus)</label>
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
                  <label style={{ fontSize: '11px', color: '#64748b' }}>K (Potassium)</label>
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

            <button
              type="submit"
              disabled={loading}
              style={{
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
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <FlaskConical size={18} />}
              {loading ? 'Evaluating Nutrient Dynamics...' : 'Calculate Fertilizer Dosage'}
            </button>
          </form>
        </div>

        {/* Advisory Output */}
        <div>
          {result ? (
            <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <CheckCircle2 size={24} color="#16a34a" />
                <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                  Prescribed Nutrient Advisory
                </h2>
              </div>

              <div style={{ background: '#fef3c7', padding: '14px 16px', borderRadius: '12px', border: '1px solid #fde68a', marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#92400e' }}>NUTRIENT ASSESSMENT STATUS</div>
                <div style={{ fontSize: '13.5px', color: '#78350f', marginTop: '4px', fontWeight: 600 }}>
                  {result.nutrientStatus}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '12px', border: '1px solid #86efac' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#14532d' }}>RECOMMENDED FERTILIZER FORMULATION</div>
                  <div style={{ fontSize: '17px', fontWeight: 800, color: '#15803d', marginTop: '4px' }}>
                    {result.recommendedFertilizer}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>APPLICATION DOSAGE</div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
                      {result.dosage}
                    </div>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>OPTIMAL APPLICATION TIMING</div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginTop: '4px' }}>
                      {result.timing}
                    </div>
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155' }}>SAFETY PRECAUTIONS & SOIL BUFFERING</div>
                  <div style={{ fontSize: '13px', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
                    {result.precautions}
                  </div>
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
              <FlaskConical size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#334155' }}>Awaiting Soil Chemical Test</h3>
              <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '340px', marginTop: '6px' }}>
                Input current soil test values to generate customized NPK correction formulas and growth stage dosages.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
