import { BarChart3, CheckCircle, XCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ADMIN_PIN = process.env.REACT_APP_ADMIN_PIN || '4321';
const API_BASE = process.env.REACT_APP_API_BASE || 'https://6901dd10b208b24affe4028c.mockapi.io';
const RESULTS_RESOURCE = process.env.REACT_APP_RESULTS_RESOURCE || 'exam/exam';

export default function AdminPanel() {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [results, setResults] = useState([]);

  // 🔐 Admin authentication
  useEffect(() => {
    const already = sessionStorage.getItem('admin_authed') === '1';
    if (already) {
      setAuthed(true);
      return;
    }
    const pin = window.prompt('Enter Admin PIN');
    if (pin === ADMIN_PIN) {
      sessionStorage.setItem('admin_authed', '1');
      setAuthed(true);
    } else {
      alert('Invalid PIN');
      navigate('/');
    }
  }, [navigate]);

  // 📥 Fetch data
  useEffect(() => {
    if (!authed) return;
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`${API_BASE}/${RESULTS_RESOURCE}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        // ✅ Sort newest first
        const sorted = Array.isArray(data)
          ? [...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          : [];

        // ✅ Only keep relevant fields
        const cleaned = sorted.map(r => ({
          createdAt: r.createdAt,
          name: r.name,
          result: r.result,
          getBan: r.getBan,
          Direction: r.Direction,
          level: r.level, // only include "level", ignore "levev"
          id: r.id,
        }));

        setResults(cleaned);
      } catch (e) {
        setError(e.message || 'Failed to load results');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [authed]);

  // 📄 CSV export (only with allowed fields)
  const csvHref = useMemo(() => {
    if (!results.length) return '';
    const headers = ['createdAt', 'name', 'result', 'getBan', 'Direction', 'level', 'id'];
    const rows = results.map(r => headers.map(h => String(r[h] ?? '')));
    const csv = [headers.join(','), ...rows.map(r =>
      r.map(v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v).join(',')
    )].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    return URL.createObjectURL(blob);
  }, [results]);

  if (!authed) return null;

  return (
    <div className="container py-4">
      <div className="bg-white rounded-3 shadow p-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h1 className="h4 d-flex align-items-center m-0">
            <BarChart3 className="me-2" /> Admin Panel
          </h1>
          <div className="d-flex gap-2">
            <a
              href={csvHref || '#'}
              download={`results_${Date.now()}.csv`}
              className={`btn btn-primary ${!results.length ? 'disabled' : ''}`}
              onClick={(e) => { if (!results.length) e.preventDefault(); }}
            >
              Export CSV
            </a>
            <button className="btn btn-secondary" onClick={() => navigate('/')}>
              Back
            </button>
          </div>
        </div>

        {loading && <p className="text-muted m-0">Loading…</p>}
        {!!error && <p className="text-danger m-0">{error}</p>}

        {!loading && !error && results.length === 0 && (
          <p className="text-muted m-0">No results yet.</p>
        )}

        {!loading && !error && results.length > 0 && (
          <div className="list-group">
            {results.map((r) => (
              <div key={r.id} className="list-group-item">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <div className="fw-semibold">{r.name}</div>
                    <div className="text-muted small">
                      {new Date(r.createdAt).toLocaleString()}
                    </div>
                    {r.Direction && (
                      <div className="small text-info mt-1">
                        Direction: {r.Direction}
                      </div>
                    )}
                    {r.level && (
                      <div className="small text-secondary mt-1">
                        Level: {r.level}
                      </div>
                    )}
                    {r.getBan ? (
                      <div className="small text-danger d-flex align-items-center gap-1 mt-1">
                        <XCircle className="me-1" /> Flagged (left/hidden/fullscreen exit)
                      </div>
                    ) : (
                      <div className="small text-success d-flex align-items-center gap-1 mt-1">
                        <CheckCircle className="me-1" /> Completed
                      </div>
                    )}
                  </div>
                  <div
                    className={`fw-bold ${
                      parseInt(r.result) >= 70
                        ? 'text-success'
                        : parseInt(r.result) >= 50
                        ? 'text-warning'
                        : 'text-danger'
                    }`}
                  >
                    {r.result}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
