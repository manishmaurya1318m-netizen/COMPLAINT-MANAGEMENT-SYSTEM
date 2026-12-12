import { useEffect, useState } from 'react';
import { api } from './api';

const STATUSES = ['Pending', 'In Progress', 'Resolved'];
const CATEGORIES = ['Hostel', 'Classroom', 'Library', 'Internet', 'Other'];

export default function Dashboard({ user, logout }) {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const isAdmin = user.role === 'admin';

  async function load() {
    try {
      setComplaints(await api('/complaints'));
      setError('');
    } catch (err) {
      if (err.message === 'Please login karein') logout();
      else setError(err.message);
    }
  }
  useEffect(() => { load(); }, []); // page khulte hi data lao

  // API call karo, phir list dobara lao
  async function run(path, method, body) {
    try {
      await api(path, method, body);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function addComplaint(e) {
    e.preventDefault();
    const form = e.target;
    if (await run('/complaints', 'POST', Object.fromEntries(new FormData(form)))) form.reset();
  }

  function updateComplaint(e, id) {
    e.preventDefault();
    run(`/complaints/${id}`, 'PUT', Object.fromEntries(new FormData(e.target)));
  }

  const shown = complaints.filter((c) => filter === 'All' || c.status === filter);

  return (
    <>
      <div className="stats">
        {['All', ...STATUSES].map((s) => (
          <button key={s} className={`card ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
            <strong>{s === 'All' ? complaints.length : complaints.filter((c) => c.status === s).length}</strong>
            {s}
          </button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}

      {!isAdmin && (
        <form className="card" onSubmit={addComplaint}>
          <h2>Nayi complaint</h2>
          <input name="title" placeholder="Title" maxLength="100" required />
          <select name="category">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          <textarea name="description" placeholder="Problem likhein" maxLength="1000" required />
          <button>Submit</button>
        </form>
      )}

      {shown.length === 0 && <p>Koi complaint nahi hai.</p>}

      {shown.map((c) => (
        <div className="card" key={c._id}>
          <h3>{c.title} <span className={`badge ${c.status.replace(' ', '')}`}>{c.status}</span></h3>
          <small>{c.category} · {c.student?.name} · {new Date(c.createdAt).toLocaleDateString('en-IN')}</small>
          <p>{c.description}</p>
          {c.remark && <p><b>Admin:</b> {c.remark}</p>}

          {isAdmin && (
            <form className="row" onSubmit={(e) => updateComplaint(e, c._id)}>
              <select name="status" aria-label="Status" defaultValue={c.status}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <input name="remark" placeholder="Jawab likhein" defaultValue={c.remark} />
              <button>Update</button>
            </form>
          )}
          {!isAdmin && c.status === 'Pending' && (
            <button className="link" onClick={() => confirm('Delete karein?') && run(`/complaints/${c._id}`, 'DELETE')}>Delete</button>
          )}
        </div>
      ))}
    </>
  );
}
