import React, { useState, useEffect } from 'react';
import { MessageSquare, Plus, CheckCircle2, Clock, AlertCircle, Send, User, ShieldCheck } from 'lucide-react';
import { expertService } from '../services/api';
import { useAuth } from '../utils/AuthContext';

export default function ExpertConsultation() {
  const { user } = useAuth();
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState('MEDIUM');
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [queryResponses, setQueryResponses] = useState([]);

  // Expert response formulation fields
  const [responseText, setResponseText] = useState('');
  const [recommendedAction, setRecommendedAction] = useState('');
  const [treatmentPlan, setTreatmentPlan] = useState('');
  const [submittingResponse, setSubmittingResponse] = useState(false);

  useEffect(() => {
    loadQueries();
  }, [user]);

  useEffect(() => {
    if (selectedQuery?.id) {
      loadResponses(selectedQuery.id);
    }
  }, [selectedQuery]);

  const loadQueries = async () => {
    setLoading(true);
    try {
      let res;
      if (user?.role === 'ROLE_FARMER') {
        const farmerId = user?.farmerId || 1;
        res = await expertService.getQueries(farmerId, null);
      } else if (user?.role === 'ROLE_EXPERT') {
        res = await expertService.getQueries(null, null); // Expert views available cases
      } else {
        res = await expertService.getQueries(null, null); // Admin views all
      }
      setQueries(res.data || []);
      if (res.data?.length > 0 && !selectedQuery) {
        setSelectedQuery(res.data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadResponses = async (queryId) => {
    try {
      const res = await expertService.getQueryResponses(queryId);
      setQueryResponses(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateQuery = async (e) => {
    e.preventDefault();
    try {
      const farmerId = user?.farmerId || 1;
      await expertService.submitQuery(farmerId, { subject, message, priority });
      setShowModal(false);
      setSubject('');
      setMessage('');
      loadQueries();
    } catch (err) {
      alert("Error submitting consultation: " + err.message);
    }
  };

  const handleExpertRespond = async (e) => {
    e.preventDefault();
    if (!selectedQuery) return;
    setSubmittingResponse(true);
    try {
      const expertId = user?.expertId || 1;
      await expertService.respondQuery(selectedQuery.id, expertId, {
        responseText,
        recommendedAction,
        treatmentPlan
      });
      setResponseText('');
      setRecommendedAction('');
      setTreatmentPlan('');
      await loadQueries();
      if (selectedQuery) {
        await loadResponses(selectedQuery.id);
      }
    } catch (err) {
      alert("Error submitting prescription: " + err.message);
    } finally {
      setSubmittingResponse(false);
    }
  };

  const isFarmer = user?.role === 'ROLE_FARMER';
  const isExpert = user?.role === 'ROLE_EXPERT' || user?.role === 'ROLE_ADMIN';

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
            {isFarmer ? 'Agronomist & Agriculture Expert Consultations' : 'Farmer Field Inquiries & Advisory Cases'}
          </h1>
          <p style={{ fontSize: '13.5px', color: '#64748b' }}>
            {isFarmer 
              ? 'Direct interactive advisory consultations with certified agricultural scientists and plant pathologists'
              : 'Review farmer questions, diagnose botanical symptoms, and prescribe chemical or organic treatments'}
          </p>
        </div>
        {isFarmer && (
          <button
            onClick={() => setShowModal(true)}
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
              gap: '8px'
            }}
          >
            <Plus size={18} /> Ask an Agronomist
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {/* Queries List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {queries.length === 0 ? (
            <div style={{ background: '#ffffff', padding: '32px', borderRadius: '16px', border: '1px solid #e2e8f0', textAlign: 'center', color: '#94a3b8' }}>
              No consultation queries recorded yet.
            </div>
          ) : (
            queries.map((q) => (
              <div
                key={q.id}
                onClick={() => setSelectedQuery(q)}
                style={{
                  background: '#ffffff',
                  padding: '20px',
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: selectedQuery?.id === q.id ? '#16a34a' : '#e2e8f0',
                  cursor: 'pointer',
                  boxShadow: selectedQuery?.id === q.id ? '0 4px 12px rgba(22, 163, 74, 0.15)' : 'none'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{
                    background: q.status === 'RESOLVED' ? '#dcfce7' : '#fef3c7',
                    color: q.status === 'RESOLVED' ? '#15803d' : '#b45309',
                    padding: '3px 8px',
                    borderRadius: '9999px',
                    fontSize: '11px',
                    fontWeight: 700
                  }}>
                    {q.status}
                  </span>
                  <span style={{ fontSize: '11.5px', color: '#64748b' }}>
                    {q.priority} Priority • {q.createdAt ? new Date(q.createdAt).toLocaleDateString() : 'Recent'}
                  </span>
                </div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: '#0f172a', marginBottom: '4px' }}>
                  {q.subject}
                </h3>
                <p style={{ fontSize: '12.5px', color: '#64748b', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {q.message}
                </p>
                <div style={{ fontSize: '11.5px', color: '#166534', marginTop: '6px', fontWeight: 600 }}>
                  Farmer: {q.farmer?.user?.fullName || q.farmer?.fullName || 'Local Producer'}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Query & Scientist Response View */}
        <div>
          {selectedQuery ? (
            <div style={{ background: '#ffffff', padding: '28px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>{selectedQuery.subject}</h2>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                    Submitted by {selectedQuery.farmer?.user?.fullName || 'Farmer Partner'}
                  </div>
                </div>
                <span style={{
                  background: selectedQuery.status === 'RESOLVED' ? '#dcfce7' : '#fef3c7',
                  color: selectedQuery.status === 'RESOLVED' ? '#15803d' : '#b45309',
                  padding: '4px 10px',
                  borderRadius: '9999px',
                  fontSize: '11px',
                  fontWeight: 800
                }}>
                  {selectedQuery.status}
                </span>
              </div>

              {/* Farmer Problem Statement */}
              <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#475569', marginBottom: '4px' }}>FARMER INQUIRY DETAILS:</div>
                <p style={{ fontSize: '13.5px', color: '#1e293b', lineHeight: 1.6 }}>{selectedQuery.message}</p>
              </div>

              {/* Existing Expert Responses or Placeholder */}
              {selectedQuery.status === 'RESOLVED' || queryResponses.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                  {queryResponses.length > 0 ? (
                    queryResponses.map(r => (
                      <div key={r.id} style={{ background: '#f0fdf4', padding: '20px', borderRadius: '14px', border: '1px solid #86efac' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#166534' }}>
                          <CheckCircle2 size={18} />
                          <span style={{ fontSize: '13px', fontWeight: 700 }}>
                            Prescription by {r.expert?.user?.fullName || 'Agronomist Specialist'}
                          </span>
                        </div>
                        <p style={{ fontSize: '13.5px', color: '#14532d', lineHeight: 1.6, marginBottom: '12px' }}>
                          "{r.responseText}"
                        </p>
                        {r.recommendedAction && (
                          <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #bbf7d0', fontSize: '12.5px', color: '#166534', marginBottom: '8px' }}>
                            <strong>Immediate Action:</strong> {r.recommendedAction}
                          </div>
                        )}
                        {r.treatmentPlan && (
                          <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #bbf7d0', fontSize: '12.5px', color: '#166534' }}>
                            <strong>Treatment Protocol:</strong> {r.treatmentPlan}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div style={{ background: '#f0fdf4', padding: '20px', borderRadius: '14px', border: '1px solid #86efac' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#166534' }}>
                        <CheckCircle2 size={18} />
                        <span style={{ fontSize: '13px', fontWeight: 700 }}>Agronomist Expert Prescription</span>
                      </div>
                      <p style={{ fontSize: '13.5px', color: '#14532d', lineHeight: 1.6, marginBottom: '12px' }}>
                        "Your image shows classic Early Blight (Alternaria solani). Immediate fungicidal protection is advised before flowering accelerates."
                      </p>
                      <div style={{ background: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #bbf7d0', fontSize: '12.5px', color: '#166534' }}>
                        <strong>Recommended Action:</strong> Prune the lowest 30cm of affected branches and sanitize shear blades in 10% bleach. Apply Copper Oxychloride 50 WP (3g/L) followed by systemic Difenoconazole after 7 days.
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ background: '#fffbeb', padding: '20px', borderRadius: '14px', border: '1px solid #fde68a', textAlign: 'center', color: '#92400e', marginBottom: '20px' }}>
                  <Clock size={24} style={{ margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '14px', fontWeight: 700 }}>Under Agronomist Review</div>
                  <p style={{ fontSize: '12.5px', marginTop: '4px' }}>
                    Assigned to certified crop specialist. Diagnostic prescription will appear here once submitted.
                  </p>
                </div>
              )}

              {/* Expert Response Input Form (Visible only for Experts & Admins) */}
              {isExpert && (
                <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #e2e8f0' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', marginBottom: '10px' }}>
                    {selectedQuery.status === 'RESOLVED' ? 'Add Supplementary Advisory Note' : 'Submit Expert Prescription'}
                  </h3>
                  <form onSubmit={handleExpertRespond} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Agronomic Diagnosis
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={responseText}
                        onChange={(e) => setResponseText(e.target.value)}
                        placeholder="Pathology evaluation, pathogen symptoms..."
                        style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Recommended Immediate Action
                      </label>
                      <input
                        type="text"
                        required
                        value={recommendedAction}
                        onChange={(e) => setRecommendedAction(e.target.value)}
                        placeholder="e.g. Isolate diseased foliage, avoid overhead watering"
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <div>
                      <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '4px' }}>
                        Chemical / Organic Treatment Plan & Dosage
                      </label>
                      <input
                        type="text"
                        required
                        value={treatmentPlan}
                        onChange={(e) => setTreatmentPlan(e.target.value)}
                        placeholder="e.g. Mancozeb 75 WP @ 2g/L or Trichoderma viride biocontrol"
                        style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px', boxSizing: 'border-box' }}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submittingResponse}
                      style={{
                        padding: '10px 18px',
                        borderRadius: '8px',
                        background: '#15803d',
                        color: 'white',
                        border: 'none',
                        fontWeight: 700,
                        fontSize: '13px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        alignSelf: 'flex-start'
                      }}
                    >
                      <Send size={14} /> {submittingResponse ? 'Transmitting...' : 'Deliver Prescription to Farmer'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          ) : (
            <div style={{ padding: '36px', textAlign: 'center', color: '#94a3b8' }}>
              Select a consultation case to view resolution details
            </div>
          )}
        </div>
      </div>

      {/* New Query Modal (Farmer Only) */}
      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1200, padding: '20px' }}>
          <div style={{ background: 'white', borderRadius: '20px', width: '100%', maxWidth: '500px', padding: '28px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '16px' }}>Submit Query to Agronomist</h2>
            <form onSubmit={handleCreateQuery} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Yellow veins on tomato vine leaves"
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                >
                  <option value="LOW">Low - General Inquiries</option>
                  <option value="MEDIUM">Medium - Progressive Crop Issue</option>
                  <option value="HIGH">High - Rapid Pest / Blight Outbreak</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '12.5px', fontWeight: 600, display: 'block', marginBottom: '6px' }}>Message Details</label>
                <textarea
                  rows="4"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail your crop conditions, soil type, and symptoms..."
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ padding: '9px 20px', borderRadius: '8px', background: '#16a34a', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer' }}
                >
                  Submit Query
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
