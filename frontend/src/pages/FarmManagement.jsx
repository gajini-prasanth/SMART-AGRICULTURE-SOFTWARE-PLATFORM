import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Edit2, Trash2, Calendar, Droplets, Sprout, AlertCircle, CheckCircle } from 'lucide-react';
import { farmService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function FarmManagement() {
  const { user } = useAuth();
  const [farms, setFarms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingFarm, setEditingFarm] = useState(null);
  const [msg, setMsg] = useState({ text: '', type: '' });

  const [formData, setFormData] = useState({
    farmName: '',
    location: '',
    areaAcres: 3.5,
    soilType: 'Loamy',
    irrigationType: 'Drip Irrigation',
    currentCrop: 'Tomato',
    previousCrop: 'Wheat',
    plantingDate: '2026-08-15',
    expectedHarvestDate: '2026-11-20',
    status: 'ACTIVE'
  });

  useEffect(() => {
    loadFarms();
  }, [user]);

  const loadFarms = async () => {
    try {
      setLoading(false);
      const farmerId = user?.farmerId || 1;
      const res = await farmService.getFarms(farmerId);
      setFarms(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleOpenAdd = () => {
    setEditingFarm(null);
    setFormData({
      farmName: '',
      location: '',
      areaAcres: 3.0,
      soilType: 'Loamy',
      irrigationType: 'Drip Irrigation',
      currentCrop: 'Wheat',
      previousCrop: 'Paddy',
      plantingDate: '2026-09-01',
      expectedHarvestDate: '2026-12-15',
      status: 'ACTIVE'
    });
    setShowModal(true);
  };

  const handleOpenEdit = (farm) => {
    setEditingFarm(farm);
    setFormData({
      farmName: farm.farmName,
      location: farm.location,
      areaAcres: farm.areaAcres,
      soilType: farm.soilType,
      irrigationType: farm.irrigationType,
      currentCrop: farm.currentCrop || '',
      previousCrop: farm.previousCrop || '',
      plantingDate: farm.plantingDate || '',
      expectedHarvestDate: farm.expectedHarvestDate || '',
      status: farm.status || 'ACTIVE'
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this farm record?")) {
      try {
        await farmService.deleteFarm(id);
        setMsg({ text: 'Farm record successfully deleted.', type: 'success' });
        loadFarms();
      } catch (err) {
        setMsg({ text: 'Failed to delete farm record.', type: 'error' });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const farmerId = user?.farmerId || 1;
    try {
      if (editingFarm) {
        await farmService.updateFarm(editingFarm.id, formData);
        setMsg({ text: 'Farm record updated successfully.', type: 'success' });
      } else {
        await farmService.createFarm(farmerId, formData);
        setMsg({ text: 'New farm plot registered successfully.', type: 'success' });
      }
      setShowModal(false);
      loadFarms();
    } catch (err) {
      setMsg({ text: 'Error saving farm record: ' + (err.response?.data?.message || err.message), type: 'error' });
    }
  };

  return (
    <div className="animate-fade">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>Farm Land & Plot Management</h1>
          <p style={{ fontSize: '13.5px', color: '#64748b' }}>
            Record multiple land holdings, crop rotations, soil specifications, and harvest calendars
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          style={{
            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
            color: 'white',
            border: 'none',
            padding: '10px 18px',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '13.5px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
          }}
        >
          <Plus size={18} /> Add New Plot
        </button>
      </div>

      {msg.text && (
        <div style={{
          padding: '12px 16px',
          borderRadius: '10px',
          marginBottom: '20px',
          background: msg.type === 'success' ? '#f0fdf4' : '#fef2f2',
          border: '1px solid',
          borderColor: msg.type === 'success' ? '#bbf7d0' : '#fecaca',
          color: msg.type === 'success' ? '#166534' : '#991b1b',
          fontSize: '13.5px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          {msg.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          {msg.text}
        </div>
      )}

      {/* Farm Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {farms.map((farm) => (
          <div
            key={farm.id}
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              padding: '22px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
              <div>
                <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a' }}>{farm.farmName}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#64748b', fontSize: '12.5px', marginTop: '2px' }}>
                  <MapPin size={13} /> {farm.location}
                </div>
              </div>
              <span style={{
                background: farm.status === 'ACTIVE' ? '#dcfce7' : '#f1f5f9',
                color: farm.status === 'ACTIVE' ? '#15803d' : '#64748b',
                padding: '4px 10px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontWeight: 700
              }}>
                {farm.status}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', background: '#f8fafc', padding: '14px', borderRadius: '12px', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>CULTIVATED AREA</div>
                <div style={{ fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>{farm.areaAcres} Acres</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>SOIL TYPE</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{farm.soilType}</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>CURRENT CROP</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#16a34a' }}>{farm.currentCrop || 'None'}</div>
              </div>
              <div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>IRRIGATION</div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{farm.irrigationType}</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
              <div style={{ fontSize: '12px', color: '#64748b' }}>
                Prev Crop: <strong>{farm.previousCrop || 'N/A'}</strong>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleOpenEdit(farm)}
                  style={{
                    background: '#f1f5f9',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '7px 10px',
                    color: '#334155',
                    cursor: 'pointer'
                  }}
                >
                  <Edit2 size={15} />
                </button>
                <button
                  onClick={() => handleDelete(farm.id)}
                  style={{
                    background: '#fef2f2',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '7px 10px',
                    color: '#dc2626',
                    cursor: 'pointer'
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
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
            maxWidth: '560px',
            padding: '28px',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '20px' }}>
              {editingFarm ? 'Edit Farm Record' : 'Register New Farm Plot'}
            </h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Farm / Plot Name</label>
                <input
                  type="text"
                  required
                  value={formData.farmName}
                  onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
                  placeholder="e.g. North Canal Paddy Plot"
                  style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Location / Village</label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Mogar South, Anand"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Area (Acres)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={formData.areaAcres}
                    onChange={(e) => setFormData({ ...formData, areaAcres: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Soil Type</label>
                  <select
                    value={formData.soilType}
                    onChange={(e) => setFormData({ ...formData, soilType: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="Loamy">Loamy</option>
                    <option value="Clay Loam">Clay Loam</option>
                    <option value="Sandy Loam">Sandy Loam</option>
                    <option value="Black Cotton">Black Cotton</option>
                    <option value="Red Laterite">Red Laterite</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Irrigation Type</label>
                  <select
                    value={formData.irrigationType}
                    onChange={(e) => setFormData({ ...formData, irrigationType: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="Drip Irrigation">Drip Irrigation</option>
                    <option value="Sprinkler">Sprinkler</option>
                    <option value="Canal Irrigation">Canal Irrigation</option>
                    <option value="Borewell Flood">Borewell Flood</option>
                    <option value="Rainfed">Rainfed</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Current Crop</label>
                  <input
                    type="text"
                    value={formData.currentCrop}
                    onChange={(e) => setFormData({ ...formData, currentCrop: e.target.value })}
                    placeholder="e.g. Tomato"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Previous Crop</label>
                  <input
                    type="text"
                    value={formData.previousCrop}
                    onChange={(e) => setFormData({ ...formData, previousCrop: e.target.value })}
                    placeholder="e.g. Wheat"
                    style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ padding: '10px 18px', borderRadius: '10px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '10px 22px', borderRadius: '10px', background: '#16a34a', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}
                >
                  Save Farm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
