export default function ParkCard({ park, parkData, onOpen, isActive }) {
  const visits = Array.isArray(parkData) ? parkData : [];
  const isVisited = visits.length > 0;
  const firstDate = [...visits]
    .filter(v => v.d).sort((a, b) => a.d.localeCompare(b.d))[0]?.d || null;

  return (
    <div
      className={`park-card-badge ${isVisited ? 'visited' : 'unvisited'} ${isActive ? 'active' : ''}`}
      onClick={() => onOpen(park)}
    >
      <div className="badge-inner" style={{ background: park.color }}>
        <span className="badge-code">{park.id}</span>
        {isVisited && firstDate && (
          <span className="badge-date-stamp">{firstDate.slice(0, 7)}</span>
        )}
        {visits.length > 1 && (
          <span className="badge-multi">×{visits.length}</span>
        )}
      </div>
      <div className="badge-name">{park.name}</div>
      <div className="badge-state">{park.state}</div>
    </div>
  );
}
