import React, { useState } from 'react';
import { ScanSearch, Upload, AlertTriangle, ShieldCheck, CheckCircle2, RefreshCw, Info, FileText } from 'lucide-react';
import { diseaseService, expertService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function DiseaseDetection() {
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [cropHint, setCropHint] = useState('Tomato');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [consultModal, setConsultModal] = useState(false);
  const [consultMsg, setConsultMsg] = useState('');
  const [consultSent, setConsultSent] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      setResult(null);
    }
  };

  const handleDiagnose = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload a leaf photograph first.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const farmerId = user?.farmerId || 1;
      const res = await diseaseService.predictDisease(farmerId, cropHint, formData);
      setResult(res.data.result || res.data);
    } catch (err) {
      alert("Vision diagnostic error: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleSendToExpert = async () => {
    try {
      const farmerId = user?.farmerId || 1;
      await expertService.submitQuery(farmerId, {
        subject: `Verification for ${result?.crop_name} ${result?.detected_disease}`,
        message: consultMsg || `Please review AI diagnosis (${result?.detected_disease} with ${result?.confidence_percentage}% confidence) for leaf symptoms.`,
        diseasePredictionId: result?.id,
        priority: 'HIGH'
      });
      setConsultSent(true);
      setTimeout(() => {
        setConsultModal(false);
        setConsultSent(false);
        setConsultMsg('');
      }, 2000);
    } catch (err) {
      alert("Failed to submit expert query: " + err.message);
    }
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
          AI Computer Vision Crop Disease Diagnostic
        </h1>
        <p style={{ fontSize: '13.5px', color: '#64748b' }}>
          Upload high-resolution foliage leaf images for automated multi-spectral feature extraction and pathogen classification
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '28px' }}>
        {/* Upload & Controls */}
        <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
          <form onSubmit={handleDiagnose} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '6px' }}>
                Select Crop Species:
              </label>
              <select
                value={cropHint}
                onChange={(e) => setCropHint(e.target.value)}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '14px' }}
              >
                <option value="Tomato">Tomato (Solanaceae)</option>
                <option value="Rice">Rice (Paddy)</option>
                <option value="Cotton">Cotton (Gossypium)</option>
                <option value="Wheat">Wheat (Triticum)</option>
              </select>
            </div>

            {/* Drag & Drop File Upload Box */}
            <div style={{
              border: '2px dashed #cbd5e1',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
              background: '#f8fafc',
              position: 'relative',
              cursor: 'pointer'
            }}>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                onChange={handleFileChange}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: 0,
                  cursor: 'pointer',
                  width: '100%',
                  height: '100%'
                }}
              />
              {preview ? (
                <div>
                  <img
                    src={preview}
                    alt="Leaf specimen"
                    style={{ maxHeight: '180px', borderRadius: '10px', margin: '0 auto', objectFit: 'contain' }}
                  />
                  <div style={{ fontSize: '12px', color: '#16a34a', fontWeight: 600, marginTop: '8px' }}>
                    Photo Selected ({file?.name}) - Click to Change
                  </div>
                </div>
              ) : (
                <div>
                  <div style={{ display: 'inline-flex', padding: '12px', background: '#dcfce7', borderRadius: '50%', color: '#16a34a', marginBottom: '8px' }}>
                    <Upload size={24} />
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                    Upload Leaf Photograph
                  </div>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                    Supported formats: JPG, PNG, WEBP (Max 15 MB)
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !file}
              style={{
                padding: '13px',
                borderRadius: '12px',
                background: file ? 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)' : '#cbd5e1',
                color: 'white',
                border: 'none',
                fontWeight: 700,
                fontSize: '14.5px',
                cursor: file ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: file ? '0 4px 12px rgba(22, 163, 74, 0.3)' : 'none'
              }}
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <ScanSearch size={18} />}
              {loading ? 'Running Computer Vision Model...' : 'Diagnose Plant Pathology'}
            </button>
          </form>

          {/* Verification Disclaimer */}
          <div style={{
            marginTop: '20px',
            background: '#fffbeb',
            border: '1px solid #fde68a',
            padding: '12px 14px',
            borderRadius: '10px',
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start'
          }}>
            <Info size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '11.5px', color: '#92400e', lineHeight: 1.5 }}>
              <strong>Advisory Notice:</strong> AI predictions are automated statistical recommendations based on visual features. Never spray restricted chemical fungicides without confirmation from an agriculture scientist.
            </div>
          </div>
        </div>

        {/* Diagnostic Results Card */}
        <div>
          {result ? (
            <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
              {/* Crop Mismatch Alert Banner */}
              {result.crop_mismatch && (
                <div style={{
                  marginBottom: '20px',
                  padding: '14px 16px',
                  background: '#fffbeb',
                  border: '1px solid #fcd34d',
                  borderRadius: '12px',
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start'
                }}>
                  <AlertTriangle size={22} color="#d97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#92400e' }}>
                      Crop Species Mismatch Warning
                    </div>
                    <div style={{ fontSize: '12.5px', color: '#b45309', marginTop: '3px', lineHeight: 1.5 }}>
                      {result.mismatch_message || `Selected '${cropHint}' does not match visual morphology (identified as '${result.identified_crop}').`}
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <span style={{ fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', color: '#0f172a' }}>
                  Crop: {result.crop_name}
                </span>
                <span style={{
                  background: result.confidence_percentage >= 80 ? (result.detected_disease?.includes('Healthy') ? '#dcfce7' : '#fee2e2') : '#fef3c7',
                  color: result.confidence_percentage >= 80 ? (result.detected_disease?.includes('Healthy') ? '#15803d' : '#991b1b') : '#b45309',
                  padding: '5px 12px',
                  borderRadius: '9999px',
                  fontSize: '12px',
                  fontWeight: 800
                }}>
                  {result.confidence_percentage}% Confidence ({result.confidence_level || (result.confidence_percentage >= 80 ? 'HIGH' : 'MODERATE')})
                </span>
              </div>

              <h2 style={{ fontSize: '22px', fontWeight: 800, color: result.detected_disease?.includes('Healthy') ? '#15803d' : '#b91c1c', marginBottom: '8px' }}>
                {result.detected_disease}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '16px' }}>
                <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155' }}>Observed Leaf Symptoms:</div>
                  <div style={{ fontSize: '13px', color: '#475569', marginTop: '3px' }}>{result.symptoms}</div>
                </div>

                <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155' }}>Pathogen & Environmental Causes:</div>
                  <div style={{ fontSize: '13px', color: '#475569', marginTop: '3px' }}>{result.possible_causes}</div>
                </div>

                <div style={{ background: '#f0fdf4', padding: '14px 16px', borderRadius: '10px', border: '1px solid #86efac' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#14532d' }}>Prescribed Agronomic Treatment:</div>
                  <div style={{ fontSize: '13.5px', color: '#166534', fontWeight: 600, marginTop: '3px', lineHeight: 1.5 }}>
                    {result.recommended_actions}
                  </div>
                </div>

                <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155' }}>Long-Term Prevention Strategy:</div>
                  <div style={{ fontSize: '13px', color: '#475569', marginTop: '3px' }}>{result.prevention_methods}</div>
                </div>

                {/* Top Predictions Multi-Class Transparency */}
                {result.top_predictions && result.top_predictions.length > 0 && (
                  <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
                      Model Probability Distribution (Top-3 Predictions):
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {result.top_predictions.map((p, idx) => (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
                          <span style={{ color: '#475569' }}>
                            {idx + 1}. {p.crop} - {p.disease}
                          </span>
                          <span style={{ fontWeight: 700, color: idx === 0 ? '#16a34a' : '#64748b' }}>
                            {p.confidence}%
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button
                  onClick={() => setConsultModal(true)}
                  style={{
                    flex: 1,
                    padding: '11px',
                    borderRadius: '10px',
                    background: '#1e293b',
                    color: 'white',
                    border: 'none',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  Request Agronomist Second Opinion
                </button>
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
              <ScanSearch size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#334155' }}>No Analysis Performed Yet</h3>
              <p style={{ fontSize: '13px', color: '#64748b', maxWidth: '340px', marginTop: '6px' }}>
                Select an image of a diseased crop foliage on the left and submit for CV feature classification.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Expert Consultation Modal */}
      {consultModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '500px',
            padding: '28px'
          }}>
            <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '12px' }}>
              Forward Case to Agricultural Scientist
            </h2>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
              Submits your leaf scan and AI findings directly to an authorized plant pathologist for verification.
            </p>
            {consultSent ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#16a34a', fontWeight: 700 }}>
                <CheckCircle2 size={36} style={{ margin: '0 auto 8px' }} />
                Case Submitted! Expert will review shortly.
              </div>
            ) : (
              <div>
                <textarea
                  rows="4"
                  value={consultMsg}
                  onChange={(e) => setConsultMsg(e.target.value)}
                  placeholder="Describe field symptoms, watering schedule, or recent weather changes..."
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px', marginBottom: '16px' }}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button
                    onClick={() => setConsultModal(false)}
                    style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSendToExpert}
                    style={{ padding: '9px 18px', borderRadius: '8px', background: '#16a34a', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Send to Expert
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
