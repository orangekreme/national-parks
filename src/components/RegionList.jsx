import { useState } from 'react';
import { PARKS, REGIONS } from '../data/parks';
import ParkCard from './ParkCard';

export default function RegionList({ trackerState, onOpenPark, activeParkId, mobile }) {
  const [filter, setFilter] = useState('ALL');
  const [collapsed, setCollapsed] = useState({});

  const visitedParks = PARKS
    .filter(p => Array.isArray(trackerState[p.id]) && trackerState[p.id].length > 0)
    .sort((a, b) => {
      const da = [...(trackerState[a.id] || [])].filter(v => v.d).sort((x, y) => x.d.localeCompare(y.d))[0]?.d || '';
      const db = [...(trackerState[b.id] || [])].filter(v => v.d).sort((x, y) => x.d.localeCompare(y.d))[0]?.d || '';
      if (!da && !db) return 0;
      if (!da) return 1;
      if (!db) return -1;
      return da.localeCompare(db);
    });

  function toggleRegion(region) {
    setCollapsed(c => ({ ...c, [region]: !c[region] }));
  }

  if (filter === 'VISITED') {
    return (
      <div className="region-list">
        <div className="filter-tabs">
          <button className="filter-tab" onClick={() => setFilter('ALL')}>ALL PARKS</button>
          <button className="filter-tab active">VISITED</button>
        </div>
        {visitedParks.length === 0 ? (
          <p className="no-logs-msg">No parks visited yet.</p>
        ) : (
          <div className="visited-grid">
            {visitedParks.map(park => (
              <ParkCard
                key={park.id}
                park={park}
                parkData={trackerState[park.id]}
                onOpen={onOpenPark}
                isActive={park.id === activeParkId}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="region-list">
      <div className="filter-tabs">
        <button className="filter-tab active">ALL PARKS</button>
        <button className="filter-tab" onClick={() => setFilter('VISITED')}>VISITED</button>
      </div>

      {REGIONS.map(region => {
        const parks = PARKS.filter(p => p.region === region);
        if (parks.length === 0) return null;
        const isCollapsed = collapsed[region];
        const visitedInRegion = parks.filter(p => Array.isArray(trackerState[p.id]) && trackerState[p.id].length > 0).length;

        return (
          <div key={region} className="region-section">
            <button className="region-header" onClick={() => toggleRegion(region)}>
              <span className="region-name">{region}</span>
              <span className="region-count">{visitedInRegion}/{parks.length}</span>
              <span className="region-toggle">{isCollapsed ? '▶' : '▼'}</span>
            </button>
            <div className={`park-grid ${isCollapsed ? 'collapsed' : ''}`}>
              {parks.map(park => (
                <ParkCard
                  key={park.id}
                  park={park}
                  parkData={trackerState[park.id]}
                  onOpen={onOpenPark}
                  isActive={park.id === activeParkId}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
