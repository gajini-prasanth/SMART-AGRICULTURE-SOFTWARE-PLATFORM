import React, { useState, useEffect } from 'react';
import { BookOpen, Search, Clock, User, Tag } from 'lucide-react';
import { advisoryService } from '../services/api';

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    setLoading(true);
    try {
      const res = await advisoryService.getArticles(search);
      setArticles(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadArticles();
  };

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
          Agronomic Research & Scientific Articles
        </h1>
        <p style={{ fontSize: '13.5px', color: '#64748b' }}>
          Peer-reviewed field guides, Integrated Pest Management protocols, and nutrient optimization studies published by agriculture scientists
        </p>
      </div>

      <form onSubmit={handleSearch} style={{ maxWidth: '480px', marginBottom: '24px', display: 'flex', gap: '8px' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="text"
            placeholder="Search research articles by topic or keyword..."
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px' }}>
        {articles.map((art) => (
          <div
            key={art.id}
            style={{
              background: '#ffffff',
              borderRadius: '18px',
              border: '1px solid #e2e8f0',
              padding: '24px',
              boxShadow: 'var(--shadow-sm)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{
                  background: '#f0fdf4',
                  color: '#166534',
                  padding: '3px 8px',
                  borderRadius: '6px',
                  fontSize: '11px',
                  fontWeight: 700
                }}>
                  {art.category}
                </span>
                <span style={{ fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={12} /> {art.readTimeMinutes} min read
                </span>
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#0f172a', marginBottom: '8px', lineHeight: 1.4 }}>
                {art.title}
              </h3>
              <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.6, marginBottom: '16px' }}>
                {art.summary}
              </p>
            </div>

            <div style={{ paddingTop: '16px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '12px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={13} /> {art.author?.fullName || 'Dr. M. Arunachalam'}
              </div>
              <span style={{ fontSize: '12px', color: '#16a34a', fontWeight: 700 }}>
                Read Guide →
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
