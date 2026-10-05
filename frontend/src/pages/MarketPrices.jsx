import React, { useState } from 'react';
import { 
  Lock, 
  MapPin, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  FileSpreadsheet, 
  Plus, 
  Trash2, 
  CheckCircle,
  Filter,
  Calendar,
  X
} from 'lucide-react';
import { advisoryService, adminService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function MarketPrices() {
  const { user } = useAuth();
  const [prices, setPrices] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCrop, setSelectedCrop] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [loading, setLoading] = useState(false);

  // Admin Master Record Management State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCropName, setNewCropName] = useState('');
  const [newMarketName, setNewMarketName] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newState, setNewState] = useState('Gujarat');
  const [newCurrentPrice, setNewCurrentPrice] = useState('');
  const [newMinPrice, setNewMinPrice] = useState('');
  const [newMaxPrice, setNewMaxPrice] = useState('');
  const [newPriceDate, setNewPriceDate] = useState(new Date().toISOString().split('T')[0]);
  const [saving, setSaving] = useState(false);

  const isAdmin = user?.role === 'ROLE_ADMIN';

  useEffect(() => {
    loadPrices();
  }, [selectedCrop, selectedState]);

  const loadPrices = async () => {
    setLoading(true);
    try {
      const res = await advisoryService.getMarketPrices(selectedCrop, selectedState, search);
      setPrices(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadPrices();
  };

  const handleCreatePrice = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminService.createMarketPrice({
        cropName: newCropName,
        marketName: newMarketName,
        location: newLocation,
        state: newState,
        currentPrice: parseFloat(newCurrentPrice),
        minPrice: parseFloat(newMinPrice),
        maxPrice: parseFloat(newMaxPrice),
        priceDate: newPriceDate
      });
      setShowAddModal(false);
      setNewCropName('');
      setNewMarketName('');
      setNewLocation('');
      setNewCurrentPrice('');
      setNewMinPrice('');
      setNewMaxPrice('');
      loadPrices();
    } catch (err) {
      alert("Error adding market entry: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePrice = async (id) => {
    if (!window.confirm("Are you sure you want to delete this APMC market record?")) return;
    try {
      await adminService.deleteMarketPrice(id);
      loadPrices();
    } catch (err) {
      alert("Error deleting price entry: " + err.message);
    }
  };

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
            {isAdmin ? 'Mandi Price Master & Market Intelligence' : 'Real-Time Mandi Agricultural Market Prices'}
          </h1>
          <p style={{ fontSize: '13.5px', color: '#64748b' }}>
            {isAdmin 
              ? 'Comprehensive administrative oversight: view, add, and regulate official APMC terminal arrivals & benchmark modal prices'
              : 'Official APMC mandi terminal arrivals, minimum, maximum, and modal wholesale benchmark prices'}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            style={{
              background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
              color: 'white',
              border: 'none',
              padding: '10px 18px',
              borderRadius: '10px',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)'
            }}
          >
            <Plus size={16} /> Add Mandi Master Record
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div style={{
        background: '#ffffff',
        padding: '16px 20px',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        marginBottom: '24px',
        display: 'flex',
        gap: '14px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <form onSubmit={handleSearchSubmit} style={{ flex: 1, minWidth: '240px', display: 'flex', gap: '8px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <input
              type="text"
              placeholder="Search by crop, market name, or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '13.5px',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              background: '#0f291e',
              color: 'white',
              border: 'none',
              fontWeight: 600,
              fontSize: '13.5px',
              cursor: 'pointer'
            }}
          >
            Search
          </button>
        </form>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            style={{
              padding: '10px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              fontSize: '13.5px',
              background: '#ffffff',
              cursor: 'pointer'
            }}
          >
            <option value="">All Crop Commodities</option>
            <option value="Tomato">Tomato</option>
            <option value="Rice">Rice</option>
            <option value="Wheat">Wheat</option>
            <option value="Cotton">Cotton</option>
            <option value="Maize">Maize</option>
          </select>

          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            style={{
              padding: '10px 14px',
              borderRadius: '10px',
              border: '1px solid #cbd5e1',
              fontSize: '13.5px',
              background: '#ffffff',
              cursor: 'pointer'
            }}
          >
            <option value="">All States</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Punjab">Punjab</option>
            <option value="Haryana">Haryana</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Telangana">Telangana</option>
          </select>
        </div>
      </div>

      {/* Market Prices Table */}
      <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              <th style={{ padding: '14px 20px', fontSize: '12px', fontWeight: 700, color: '#475569' }}>CROP COMMODITY</th>
              <th style={{ padding: '14px 20px', fontSize: '12px', fontWeight: 700, color: '#475569' }}>MARKET & LOCATION</th>
              <th style={{ padding: '14px 20px', fontSize: '12px', fontWeight: 700, color: '#475569' }}>STATE</th>
              <th style={{ padding: '14px 20px', fontSize: '12px', fontWeight: 700, color: '#475569' }}>MODAL PRICE</th>
              <th style={{ padding: '14px 20px', fontSize: '12px', fontWeight: 700, color: '#475569' }}>MIN - MAX RANGE</th>
              <th style={{ padding: '14px 20px', fontSize: '12px', fontWeight: 700, color: '#475569' }}>DATE</th>
              {isAdmin && (
                <th style={{ padding: '14px 20px', fontSize: '12px', fontWeight: 700, color: '#475569' }}>ADMIN ACTION</th>
              )}
            </tr>
          </thead>
          <tbody>
            {prices.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 7 : 6} style={{ padding: '32px', textAlign: 'center', color: '#94a3b8' }}>
                  No mandi price records found matching criteria.
                </td>
              </tr>
            ) : (
              prices.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 700, color: '#0f172a', fontSize: '14px' }}>
                    {p.cropName}
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '13.5px', color: '#334155' }}>
                    <div style={{ fontWeight: 600 }}>{p.marketName}</div>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>{p.location}</div>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '13.5px', color: '#64748b' }}>
                    {p.state}
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '15px', fontWeight: 800, color: '#16a34a' }}>
                    ₹{p.currentPrice} <span style={{ fontSize: '11px', fontWeight: 500, color: '#64748b' }}>/ Quintal</span>
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '12.5px', color: '#475569' }}>
                    ₹{p.minPrice} — ₹{p.maxPrice}
                  </td>
                  <td style={{ padding: '16px 20px', fontSize: '12.5px', color: '#64748b' }}>
                    {p.priceDate}
                  </td>
                  {isAdmin && (
                    <td style={{ padding: '16px 20px' }}>
                      <button
                        onClick={() => handleDeletePrice(p.id)}
                        title="Delete APMC Mandi Record"
                        style={{
                          background: 'rgba(239, 68, 68, 0.1)',
                          color: '#dc2626',
                          border: '1px solid rgba(239, 68, 68, 0.25)',
                          padding: '6px 10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '11.5px',
                          fontWeight: 600
                        }}
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Mandi Record Modal (Admin Only) */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 1200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            width: '100%',
            maxWidth: '500px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
                New APMC Mandi Price Entry
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreatePrice} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Crop Commodity</label>
                  <input
                    type="text"
                    required
                    value={newCropName}
                    onChange={(e) => setNewCropName(e.target.value)}
                    placeholder="e.g. Tomato"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Market APMC Yard</label>
                  <input
                    type="text"
                    required
                    value={newMarketName}
                    onChange={(e) => setNewMarketName(e.target.value)}
                    placeholder="e.g. Anand APMC"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Location / City</label>
                  <input
                    type="text"
                    required
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Anand"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>State</label>
                  <select
                    value={newState}
                    onChange={(e) => setNewState(e.target.value)}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                  >
                    <option value="Gujarat">Gujarat</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Rajasthan">Rajasthan</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Modal Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newCurrentPrice}
                    onChange={(e) => setNewCurrentPrice(e.target.value)}
                    placeholder="2450"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Min Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newMinPrice}
                    onChange={(e) => setNewMinPrice(e.target.value)}
                    placeholder="2100"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Max Price (₹)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newMaxPrice}
                    onChange={(e) => setNewMaxPrice(e.target.value)}
                    placeholder="2600"
                    style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>Record Date</label>
                <input
                  type="date"
                  required
                  value={newPriceDate}
                  onChange={(e) => setNewPriceDate(e.target.value)}
                  style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{ padding: '8px 20px', borderRadius: '8px', border: 'none', background: '#16a34a', color: 'white', fontWeight: 700, cursor: 'pointer' }}
                >
                  {saving ? 'Creating...' : 'Save Mandi Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
