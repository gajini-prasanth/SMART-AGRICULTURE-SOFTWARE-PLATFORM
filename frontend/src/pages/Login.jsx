import React, { useState } from 'react';
import { Sprout, Lock, Mail, User, Phone, MapPin, Award, ArrowRight, ShieldCheck } from 'lucide-react';
import { authService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function Login({ onAuthSuccess }) {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState('ROLE_FARMER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  // Form states
  const [formData, setFormData] = useState({
    username: '',
    email: 'ramesh.farmer@smartagri.com',
    password: 'Password@123',
    fullName: '',
    phone: '',
    state: 'Gujarat',
    district: 'Anand',
    village: 'Mogar',
    farmLocation: 'Plot 12, Mogar Agri Zone',
    farmSizeAcres: 5.0,
    landType: 'Alluvial Wet Land',
    soilType: 'Loamy',
    irrigationType: 'Drip Irrigation',
    farmingExperienceYears: 8,
    preferredCrops: 'Tomato, Rice, Wheat',
    specialization: 'Crop Pathology & IPM',
    qualification: 'M.Sc. Agriculture',
    organization: 'Agricultural Research Centre',
    experienceYears: 10,
    licenseNumber: 'AGRI-LIC-2026',
    bio: 'Specialist in agricultural diagnostics and organic crop management.'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isRegister) {
        const payload = { ...formData, role };
        const res = await authService.register(payload);
        login(res.data);
        if (onAuthSuccess) onAuthSuccess();
      } else {
        const res = await authService.login({
          email: formData.email,
          password: formData.password
        });
        login(res.data);
        if (onAuthSuccess) onAuthSuccess();
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Authentication error.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = (demoRole) => {
    if (demoRole === 'ROLE_FARMER') {
      setRole('ROLE_FARMER');
      setIsRegister(false);
      setFormData(prev => ({ ...prev, email: 'ramesh.farmer@smartagri.com', password: 'Password@123' }));
    } else if (demoRole === 'ROLE_EXPERT') {
      setRole('ROLE_EXPERT');
      setIsRegister(false);
      setFormData(prev => ({ ...prev, email: 'expert.arun@smartagri.com', password: 'Password@123' }));
    } else if (demoRole === 'ROLE_ADMIN') {
      setRole('ROLE_ADMIN');
      setIsRegister(false);
      setFormData(prev => ({ ...prev, email: 'admin@smartagri.com', password: 'Password@123' }));
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #09261a 0%, #14532d 50%, #064e3b 100%)',
      padding: '24px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: isRegister ? '760px' : '460px',
        background: '#ffffff',
        borderRadius: '24px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        overflow: 'hidden',
        transition: 'all 0.3s ease'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #166534 0%, #15803d 100%)',
          padding: '32px 36px',
          color: 'white',
          textAlign: 'center',
          position: 'relative'
        }}>
          <div style={{
            display: 'inline-flex',
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(8px)',
            padding: '14px',
            borderRadius: '18px',
            marginBottom: '12px'
          }}>
            <Sprout size={36} color="#86efac" />
          </div>
          <h1 style={{ fontSize: '26px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
            Smart Agriculture Platform
          </h1>
          <p style={{ fontSize: '13.5px', color: '#bbf7d0', marginTop: '6px' }}>
            AI-driven decision support for farmers, agronomists & researchers
          </p>
        </div>

        {/* Demo Fast Login Pills */}
        <div style={{ padding: '16px 36px 0', display: 'flex', gap: '8px', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={() => handleDemoFill('ROLE_FARMER')}
            style={{
              padding: '6px 12px',
              borderRadius: '9999px',
              fontSize: '11.5px',
              fontWeight: 600,
              background: '#f0fdf4',
              color: '#166534',
              border: '1px solid #bbf7d0',
              cursor: 'pointer'
            }}
          >
            🌱 Login as Farmer
          </button>
          <button
            type="button"
            onClick={() => handleDemoFill('ROLE_EXPERT')}
            style={{
              padding: '6px 12px',
              borderRadius: '9999px',
              fontSize: '11.5px',
              fontWeight: 600,
              background: '#eff6ff',
              color: '#1d4ed8',
              border: '1px solid #bfdbfe',
              cursor: 'pointer'
            }}
          >
            🔬 Login as Expert
          </button>
          <button
            type="button"
            onClick={() => handleDemoFill('ROLE_ADMIN')}
            style={{
              padding: '6px 12px',
              borderRadius: '9999px',
              fontSize: '11.5px',
              fontWeight: 600,
              background: '#fef2f2',
              color: '#b91c1c',
              border: '1px solid #fecaca',
              cursor: 'pointer'
            }}
          >
            🛡️ Login as Admin
          </button>
        </div>

        {/* Form Body */}
        <div style={{ padding: '24px 36px 36px' }}>
          {error && (
            <div style={{
              padding: '12px 16px',
              borderRadius: '10px',
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              fontSize: '13px',
              marginBottom: '20px'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                {/* Role selection tab */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '8px' }}>
                    Select User Role:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={() => setRole('ROLE_FARMER')}
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        border: role === 'ROLE_FARMER' ? '2px solid #16a34a' : '1px solid #cbd5e1',
                        background: role === 'ROLE_FARMER' ? '#f0fdf4' : '#ffffff',
                        fontWeight: 600,
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      🚜 Farmer
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('ROLE_EXPERT')}
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        border: role === 'ROLE_EXPERT' ? '2px solid #0284c7' : '1px solid #cbd5e1',
                        background: role === 'ROLE_EXPERT' ? '#f0f9ff' : '#ffffff',
                        fontWeight: 600,
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      🔬 Agriculture Expert
                    </button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Username</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      required
                      placeholder="e.g. rajesh_kumar"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Rajesh Kumar"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Phone Number</label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91-9876543210"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="e.g. Gujarat"
                      style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                    />
                  </div>
                </div>

                {role === 'ROLE_FARMER' ? (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>District & Village</label>
                      <input
                        type="text"
                        name="district"
                        value={formData.district}
                        onChange={handleChange}
                        placeholder="District, Village"
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Farm Size (Acres)</label>
                      <input
                        type="number"
                        step="0.1"
                        name="farmSizeAcres"
                        value={formData.farmSizeAcres}
                        onChange={handleChange}
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                      />
                    </div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Specialization</label>
                      <input
                        type="text"
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleChange}
                        placeholder="e.g. Plant Pathology"
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Qualification</label>
                      <input
                        type="text"
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        placeholder="e.g. Ph.D. / M.Sc. Agronomy"
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
                      />
                    </div>
                  </div>
                )}
              </>
            )}

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                Email Address
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@smartagri.com"
                  style={{
                    width: '100%',
                    padding: '11px 14px 11px 40px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                <Mail size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '12.5px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  style={{
                    width: '100%',
                    padding: '11px 14px 11px 40px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
                <Lock size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '13px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                color: 'white',
                border: 'none',
                fontWeight: 700,
                fontSize: '15px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.35)',
                transition: 'all 0.2s ease'
              }}
            >
              {loading ? 'Processing...' : (isRegister ? 'Complete Registration' : 'Sign In to Platform')}
              <ArrowRight size={18} />
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              type="button"
              onClick={() => { setIsRegister(!isRegister); setError(''); }}
              style={{
                background: 'none',
                border: 'none',
                color: '#15803d',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {isRegister ? 'Already have an account? Sign In' : 'New Farmer or Agronomist? Create Profile'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
