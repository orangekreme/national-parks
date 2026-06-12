import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PARKS } from '../data/parks';
import { VICTORIA_DATA } from '../data/victoria';
import { useTrackerState } from '../hooks/useTrackerState';
import Header from '../components/Header';
import USMap from '../components/USMap';
import RegionList from '../components/RegionList';
import ParkModal from '../components/ParkModal';

export default function VictoriaPage() {
  const navigate = useNavigate();
  const { state, addVisit, updateVisit, removeVisit, shareUrl, visitedCount } =
    useTrackerState(VICTORIA_DATA, false);

  const [selectedPark, setSelectedPark] = useState(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <>
      <Header
        visitedCount={visitedCount}
        shareUrl={shareUrl}
        isVictoria={true}
        onStartOwn={() => navigate('/tracker')}
      />

      <div className="tracker-desktop">
        <div className="map-fullscreen">
          <USMap parks={PARKS} trackerState={state} onParkClick={setSelectedPark} />
        </div>
        <aside className="parks-overlay-panel">
          <RegionList trackerState={state} onOpenPark={setSelectedPark} activeParkId={selectedPark?.id} />
        </aside>
      </div>

      <div className="tracker-mobile">
        <RegionList trackerState={state} onOpenPark={setSelectedPark} activeParkId={selectedPark?.id} mobile />
      </div>

      {selectedPark && (
        <ParkModal
          park={selectedPark}
          visitData={state[selectedPark.id] || []}
          onAddVisit={addVisit}
          onUpdateVisit={updateVisit}
          onRemoveVisit={removeVisit}
          onClose={() => setSelectedPark(null)}
        />
      )}
    </>
  );
}
