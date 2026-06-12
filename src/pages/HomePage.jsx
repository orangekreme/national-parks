import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-content">
        <div className="home-emblem">🏕</div>
        <h1 className="home-title">NATIONAL PARKS</h1>
        <p className="home-subtitle">63 parks. Your adventures.</p>
        <div className="home-buttons">
          <button className="home-btn primary" onClick={() => navigate('/tracker')}>
            START TRACKING
          </button>
          <button className="home-btn secondary" onClick={() => navigate('/victoria')}>
            SEE VICTORIA&apos;S PARKS
          </button>
        </div>
      </div>
    </div>
  );
}
