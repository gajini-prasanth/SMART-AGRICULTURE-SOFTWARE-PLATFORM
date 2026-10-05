import React, { useState, useEffect } from 'react';
import { FileText, Search, ExternalLink, ShieldCheck, CheckCircle2, ChevronRight, Bookmark } from 'lucide-react';
import { advisoryService } from '../services/api';

export default function GovernmentSchemes() {
  const [schemes, setSchemes] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSchemes();
  }, []);

  const loadSchemes = async () => {
    setLoading(true);
    try {
      const res = await advisoryService.getSchemes(search);
      setSchemes(res.data);
      if (res.data.length > 0 && !selectedScheme) {
        setSelectedScheme(res.data[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadSchemes();
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
          Central & State Agriculture Government Schemes
        </h1>
        <p style={{ fontSize: '13.5px', color: '#64748b' }}>
          Verified government subsidies, PM-KISAN, crop insurance (PMFBY), organic clusters, and solar irrigation portals
        </p>
      </div>

      {/* Search Input */}
      <form onSubmit={handleSearch} style={{ maxWidth: '480px', marginBottom: '24px', display: 'flex', gap: '8px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            placeholder="Search schemes by title, acronym, or benefits..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: '100%', padding: '10px 14px 10px 38px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px' }}
          />
          <Search size={16} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '13px' }} />
        </div>
        <button
          type="submit"
          style={{ padding: '10px 18px', borderRadius: '10px', background: '#16a34a', color: 'white', border: 'none', fontWeight: 600, cursor: 'pointer' }}
        >
          Search
        </button>
      </form>

      {/* Two Column Layout: Schemes List & Detailed Pane */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        {/* Schemes List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {schemes.map((s) => (
            <div
              key={s.id}
              onClick={() => setSelectedScheme(s)}
              style={{
                background: '#ffffff',
                padding: '20px',
                borderRadius: '16px',
                border: '1px solid',
                borderColor: selectedScheme?.id === s.id ? '#16a34a' : '#e2e8f0',
                cursor: 'pointer',
                boxShadow: selectedScheme?.id === s.id ? '0 4px 12px rgba(22, 163, 74, 0.15)' : 'none',
                transition: 'all 0.2s'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <span style={{
                  background: '#f0fdf4',
                  color: '#15803d',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  fontSize: '11px',
                  fontWeight: 800
                }}>
                  {s.shortCode || 'CENTRAL SCHEME'}
                </span>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Updated: {s.lastUpdatedDate}</span>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
                {s.schemeName}
              </h3>
              <p style={{ fontSize: '12.5px', color: '#64748b', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {s.description}
              </p>
            </div>
          ))}
        </div>

        {/* Scheme Full Details Pane */}
        <div>
          {selectedScheme ? (
            <div style={{
              background: '#ffffff',
              padding: '28px',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              boxShadow: 'var(--shadow-sm)',
              position: 'sticky',
              top: '90px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                <div>
                  <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 800 }}>
                    {selectedScheme.shortCode}
                  </span>
                  <h2 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
                    {selectedScheme.schemeName}
                  </h2>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                <div>
                  <h4 style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Overview</h4>
                  <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.6 }}>{selectedScheme.description}</p>
                </div>

                <div style={{ background: '#f0fdf4', padding: '14px', borderRadius: '12px', border: '1px solid #86efac' }}>
                  <h4 style={{ fontSize: '12.5px', fontWeight: 700, color: '#166534', marginBottom: '4px' }}>Financial Benefits & Assistance</h4>
                  <p style={{ fontSize: '13px', color: '#14532d', lineHeight: 1.5 }}>{selectedScheme.benefits}</p>
                </div>

                <div>
                  <h4 style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Eligibility Criteria</h4>
                  <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>{selectedScheme.eligibility}</p>
                </div>

                <div>
                  <h4 style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Required Documentation</h4>
                  <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>{selectedScheme.requiredDocuments}</p>
                </div>

                <div>
                  <h4 style={{ fontSize: '12.5px', fontWeight: 700, color: '#334155', marginBottom: '4px' }}>Application Procedure</h4>
                  <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>{selectedScheme.applicationProcess}</p>
                </div>

                <div style={{ paddingTop: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <a
                    href={selectedScheme.officialSource}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: '#16a34a',
                      color: 'white',
                      textDecoration: 'none',
                      padding: '10px 18px',
                      borderRadius: '10px',
                      fontSize: '13px',
                      fontWeight: 700
                    }}
                  >
                    Official Portal <ExternalLink size={14} />
                  </a>
                  <span style={{ fontSize: '11px', color: '#94a3b8' }}>Verified Govt Data</span>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ padding: '36px', textAlign: 'center', color: '#94a3b8' }}>
              Select a scheme to view eligibility and application guidelines
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
