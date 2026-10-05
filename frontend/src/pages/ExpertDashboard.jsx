import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  Users, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Activity, 
  Send,
  Calendar,
  Sparkles,
  Search,
  CheckCircle
} from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { expertService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

export default function ExpertDashboard({ setActiveTab }) {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [queries, setQueries] = useState([]);
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [responseModal, setResponseModal] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [recommendedAction, setRecommendedAction] = useState('');
  const [treatmentPlan, setTreatmentPlan] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadExpertData();
  }, [user]);

  const loadExpertData = async () => {
    setLoading(true);
    try {
      const expertId = user?.expertId || null;
      const [statsRes, queriesRes] = await Promise.all([
        expertService.getDashboardStats(expertId).catch(() => ({ data: {} })),
        expertService.getQueries(null, expertId).catch(() => ({ data: [] }))
      ]);
      setStats(statsRes.data || {});
      setQueries(queriesRes.data || []);
      if (queriesRes.data?.length > 0 && !selectedQuery) {
        setSelectedQuery(queriesRes.data[0]);
      }
    } catch (err) {
      console.error("Error loading expert data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendResponse = async (e) => {
    e.preventDefault();
    if (!selectedQuery) return;
    setSubmitting(true);
    try {
      const expertId = user?.expertId || 1;
      await expertService.respondQuery(selectedQuery.id, expertId, {
        responseText,
        recommendedAction,
        treatmentPlan
      });
      setResponseModal(false);
      setResponseText('');
      setRecommendedAction('');
      setTreatmentPlan('');
      loadExpertData();
    } catch (err) {
      alert("Failed to send diagnosis: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const pendingCount = queries.filter(q => q.status === 'PENDING').length;
  const resolvedCount = queries.filter(q => q.status === 'RESOLVED').length;

  const consultationChartData = {
    labels: ['Resolved Consultations', 'Pending Farmer Cases'],
    datasets: [{
      data: [resolvedCount || 1, pendingCount || 1],
      backgroundColor: ['#16a34a', '#f59e0b'],
      borderWidth: 0
    }]
  };

  const cropDiseaseChart = {
    labels: ['Tomato Blight', 'Cotton Wilt', 'Wheat Rust', 'Rice Blast', 'Maize Spot'],
    datasets: [{
      label: 'Reported Incidents',
      data: [8, 5, 4, 3, 2],
      backgroundColor: '#0284c7',
      borderRadius: 6
    }]
  };

  return (
    <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0f291e 0%, #166534 60%, #15803d 100%)',
        borderRadius: '20px',
        padding: '28px 32px',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 10px 25px -5px rgba(21, 128, 61, 0.25)'
      }}>
        <div>
          <span style={{
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(6px)',
            padding: '4px 12px',
            borderRadius: '9999px',
            fontSize: '11.5px',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: '#86efac'
          }}>
            Agronomist Advisory & Diagnostic Station
          </span>
          <h1 style={{ fontSize: '26px', fontWeight: 800, marginTop: '8px', color: '#ffffff' }}>
            Welcome, {user?.fullName || 'Agriculture Expert'}
          </h1>
          <p style={{ color: '#bbf7d0', fontSize: '13.5px', marginTop: '4px' }}>
            {user?.specialization || 'Certified Crop Protection & Soil Pathology Specialist'} • Active Advisory Queue
          </p>
        </div>

        <button
          onClick={() => setActiveTab && setActiveTab('expert-queries')}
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
          <MessageSquare size={18} />
          View All Field Cases ({pendingCount})
        </button>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        <div style={{ background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Clock size={16} /> PENDING QUERIES
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', marginTop: '6px' }}>
            {pendingCount}
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>Awaiting specialist diagnosis</div>
        </div>

        <div style={{ background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#16a34a', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle2 size={16} /> RESOLVED ADVISORIES
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#16a34a', marginTop: '6px' }}>
            {resolvedCount}
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>Treatment protocols deployed</div>
        </div>

        <div style={{ background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#0284c7', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={16} /> TOTAL INCIDENTS
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#0284c7', marginTop: '6px' }}>
            {queries.length}
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>Farmer submissions recorded</div>
        </div>

        <div style={{ background: '#ffffff', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#7c3aed', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={16} /> CROP SCANS MONITORED
          </div>
          <div style={{ fontSize: '28px', fontWeight: 800, color: '#7c3aed', marginTop: '6px' }}>
            {stats?.totalDiseaseScans || 12}
          </div>
          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>AI vision assistance active</div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '20px' }}>
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', marginBottom: '16px' }}>
            Most Prevalent Disease Cases by Crop
          </h3>
          <div style={{ height: '220px' }}>
            <Bar data={cropDiseaseChart} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
          </div>
        </div>

        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', marginBottom: '16px' }}>
            Advisory Resolution Breakdown
          </h3>
          <div style={{ height: '220px', display: 'flex', justifyContent: 'center' }}>
            <Doughnut data={consultationChartData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Active Consultations Queue */}
      <div style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
              Pending Farmer Field Inquiries
            </h3>
            <p style={{ fontSize: '12.5px', color: '#64748b' }}>
              Review symptoms, analyze attachments, and formulate agronomic treatment plans
            </p>
          </div>
        </div>

        {queries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
            No pending consultation queries at this time.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
            {queries.slice(0, 4).map(q => (
              <div 
                key={q.id}
                style={{
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '16px',
                  background: q.status === 'PENDING' ? '#fffbeb' : '#f8fafc',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: '9999px',
                    background: q.status === 'RESOLVED' ? '#dcfce7' : '#fef3c7',
                    color: q.status === 'RESOLVED' ? '#166534' : '#92400e'
                  }}>
                    {q.status}
                  </span>
                  <span style={{ fontSize: '11.5px', color: '#64748b' }}>
                    {q.farmer?.fullName || 'Local Producer'}
                  </span>
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>
                  {q.subject}
                </div>
                <p style={{ fontSize: '12px', color: '#475569', lineHeight: 1.4 }}>
                  {q.message}
                </p>
                <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                  {q.status === 'PENDING' ? (
                    <button
                      onClick={() => {
                        setSelectedQuery(q);
                        setResponseModal(true);
                      }}
                      style={{
                        width: '100%',
                        padding: '8px',
                        background: '#15803d',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 600,
                        fontSize: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Send size={14} /> Prescribe Treatment Plan
                    </button>
                  ) : (
                    <div style={{ fontSize: '12px', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                      <CheckCircle size={14} /> Solved & Delivered
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Response Prescription Modal */}
      {responseModal && selectedQuery && (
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
            maxWidth: '540px',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
              Agronomic Diagnosis & Advisory Response
            </h3>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
              Replying to: <strong>{selectedQuery.subject}</strong> ({selectedQuery.farmer?.fullName || 'Farmer'})
            </p>

            <form onSubmit={handleSendResponse} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>
                  Scientific Diagnosis & Notes
                </label>
                <textarea
                  rows={3}
                  required
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  placeholder="Identify pathology causes, climate impact, or pathogen type..."
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>
                  Recommended Action (Immediate Field Interventions)
                </label>
                <input
                  type="text"
                  required
                  value={recommendedAction}
                  onChange={(e) => setRecommendedAction(e.target.value)}
                  placeholder="e.g. Isolate infected rows, cease overhead sprinkler irrigation"
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>
                  Chemical / Biological Treatment Plan & Dosage
                </label>
                <textarea
                  rows={2}
                  required
                  value={treatmentPlan}
                  onChange={(e) => setTreatmentPlan(e.target.value)}
                  placeholder="e.g. Apply Copper Oxychloride 50 WP @ 2.5g/L water in early morning"
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setResponseModal(false)}
                  style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{ padding: '9px 20px', borderRadius: '8px', border: 'none', background: '#16a34a', color: 'white', fontWeight: 700, cursor: 'pointer' }}
                >
                  {submitting ? 'Transmitting...' : 'Send Advisory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
