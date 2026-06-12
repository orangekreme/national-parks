import { useState, useEffect } from 'react';

function fmt(d) {
  if (!d) return '—';
  const dt = new Date(d + 'T00:00:00');
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function ParkModal({
  park, visitData,
  onAddVisit, onUpdateVisit, onRemoveVisit,
  onClose,
}) {
  const [isAdding, setIsAdding]     = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const [newDate,  setNewDate]  = useState('');
  const [newWith,  setNewWith]  = useState('');
  const [newNotes, setNewNotes] = useState('');

  const [editDate,  setEditDate]  = useState('');
  const [editWith,  setEditWith]  = useState('');
  const [editNotes, setEditNotes] = useState('');

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    setIsAdding(false);
    setEditingIndex(null);
    setNewDate(''); setNewWith(''); setNewNotes('');
  }, [park?.id]);

  if (!park) return null;

  const raw = Array.isArray(visitData) ? visitData : [];
  const visits = [...raw]
    .map((v, i) => ({ ...v, _i: i }))
    .sort((a, b) => (a.d || '').localeCompare(b.d || ''));

  function handleAdd() {
    onAddVisit(park.id, { d: newDate, w: newWith, n: newNotes });
    setIsAdding(false);
    setNewDate(''); setNewWith(''); setNewNotes('');
  }

  function startEdit(v) {
    setEditingIndex(v._i);
    setEditDate(v.d || '');
    setEditWith(v.w || '');
    setEditNotes(v.n || '');
    setIsAdding(false);
  }

  function handleSaveEdit() {
    onUpdateVisit(park.id, editingIndex, { d: editDate, w: editWith, n: editNotes });
    setEditingIndex(null);
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">

        <div className="modal-header-band" style={{ background: park.color }}>
          <div className="modal-header-badge">
            <span className="modal-badge-code">{park.id}</span>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          <div className="modal-park-name">{park.name}</div>
          <div className="modal-meta">
            <span>{park.state}</span>
            <span className="modal-meta-dot">·</span>
            <span>Est. {park.established}</span>
          </div>

          {park.funFact && (
            <div className="modal-fun-fact">
              <span className="fun-fact-icon">🏕</span>
              {park.funFact}
            </div>
          )}

          <div className="modal-divider" />

          <div className="visit-log-header">
            <span className="visit-log-label">
              VISITS{visits.length > 0 && ` (${visits.length})`}
            </span>
          </div>

          {visits.length === 0 && !isAdding && (
            <p className="no-logs-msg">No visits logged yet.</p>
          )}

          <div className="log-list">
            {visits.map(v => (
              <div key={v._i} className="log-entry">
                {editingIndex === v._i ? (
                  <div className="log-form">
                    <div className="field-group">
                      <label>DATE</label>
                      <input type="date" value={editDate} onChange={e => setEditDate(e.target.value)} />
                    </div>
                    <div className="field-group">
                      <label>WENT WITH</label>
                      <input type="text" placeholder="Who'd you go with?" value={editWith} onChange={e => setEditWith(e.target.value)} />
                    </div>
                    <div className="field-group">
                      <label>NOTES</label>
                      <textarea rows={3} placeholder="Notes" value={editNotes} onChange={e => setEditNotes(e.target.value)} />
                    </div>
                    <div className="form-actions">
                      <button className="btn-save" onClick={handleSaveEdit}>SAVE</button>
                      <button className="btn-cancel" onClick={() => setEditingIndex(null)}>CANCEL</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="log-entry-top">
                      <span className="log-date">{fmt(v.d)}</span>
                      {v.w && <span className="log-with">with {v.w}</span>}
                      <div className="log-actions">
                        <button className="btn-edit" onClick={() => startEdit(v)}>✎</button>
                        <button className="btn-remove" onClick={() => onRemoveVisit(park.id, v._i)}>✕</button>
                      </div>
                    </div>
                    {v.n && <p className="log-notes">{v.n}</p>}
                  </>
                )}
              </div>
            ))}
          </div>

          {isAdding ? (
            <div className="log-form">
              <div className="field-group">
                <label>DATE</label>
                <input type="date" value={newDate} onChange={e => setNewDate(e.target.value)} />
              </div>
              <div className="field-group">
                <label>WENT WITH</label>
                <input type="text" placeholder="Who'd you go with?" value={newWith} onChange={e => setNewWith(e.target.value)} />
              </div>
              <div className="field-group">
                <label>NOTES</label>
                <textarea rows={3} placeholder="Notes" value={newNotes} onChange={e => setNewNotes(e.target.value)} />
              </div>
              <div className="form-actions">
                <button className="btn-save" onClick={handleAdd}>SAVE VISIT</button>
                <button className="btn-cancel" onClick={() => setIsAdding(false)}>CANCEL</button>
              </div>
            </div>
          ) : (
            editingIndex === null && (
              <button className="add-log-btn" onClick={() => setIsAdding(true)}>+ LOG A VISIT</button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
