import { useState } from 'react';

export default function Header({ visitedCount, shareUrl, onStartOwn, isVictoria }) {
  const [copied, setCopied] = useState(false);

  function handleShare() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  return (
    <header className="site-header">
      <div className="header-left">
        <span className="header-logo">🏕</span>
        <span className="header-title">NATIONAL PARKS</span>
      </div>
      <div className="header-center">
        <span className="header-progress">{visitedCount} / 63</span>
        <div className="progress-bar-wrap">
          <div
            className="progress-bar-fill"
            style={{ width: `${(visitedCount / 63) * 100}%` }}
          />
        </div>
      </div>
      <div className="header-right">
        {isVictoria ? (
          <button className="header-btn" onClick={onStartOwn}>START YOURS</button>
        ) : (
          <button className="header-btn" onClick={handleShare}>
            {copied ? 'COPIED!' : 'SHARE'}
          </button>
        )}
      </div>
    </header>
  );
}
