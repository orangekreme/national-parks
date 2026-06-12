import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from 'react-simple-maps';
import { PARKS } from '../data/parks';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

const MAINLAND_PARKS = PARKS.filter(p => p.region !== 'Alaska' && p.region !== 'Hawaii & Territories');

export default function USMap({ trackerState, onParkClick }) {
  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--bg)' }}>
      <ComposableMap
        projection="geoAlbersUsa"
        projectionConfig={{ scale: 1100 }}
        style={{ width: '100%', height: '100%' }}
      >
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map(geo => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="#1a2a1a"
                stroke="#2d4a2d"
                strokeWidth={0.5}
                style={{ default: { outline: 'none' }, hover: { outline: 'none' }, pressed: { outline: 'none' } }}
              />
            ))
          }
        </Geographies>

        {MAINLAND_PARKS.map(park => {
          const pd = trackerState[park.id];
          const isVisited = (pd?.visits?.length || 0) + (pd?.trails?.length || 0) > 0;

          return (
            <Marker
              key={park.id}
              coordinates={park.coords}
              onClick={() => onParkClick(park)}
              style={{ cursor: 'pointer' }}
            >
              <circle
                r={isVisited ? 8 : 5}
                fill={isVisited ? park.color : '#1e3a1e'}
                stroke={isVisited ? '#fff' : '#3d6b3d'}
                strokeWidth={isVisited ? 1.5 : 1}
                opacity={isVisited ? 1 : 0.7}
              />
              {isVisited && (
                <circle r={11} fill="none" stroke={park.color} strokeWidth={1} opacity={0.5} />
              )}
            </Marker>
          );
        })}
      </ComposableMap>
    </div>
  );
}
