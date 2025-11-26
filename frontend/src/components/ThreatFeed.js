import React from 'react';
import './ThreatFeed.css';

function ThreatFeed({ threats }) {
  return (
    <div className="threat-feed">
      <h2>Live Threat Feed</h2>
      <div className="feed-container">
        {threats.length === 0 ? (
          <p className="no-threats">Waiting for threats...</p>
        ) : (
          threats.map((threat) => (
            <div key={threat.id} className={`threat-item severity-${threat.severity}`}>
              <div className="threat-header">
                <span className={`threat-type`}>{threat.type}</span>
                <span className={`threat-severity badge-${threat.severity}`}>
                  {threat.severity.toUpperCase()}
                </span>
              </div>
              <div className="threat-details">
                <div className="threat-location">
                  <span className="location-badge source">{threat.source.code}</span>
                  <span className="arrow">→</span>
                  <span className="location-badge target">{threat.target.code}</span>
                </div>
                <div className="threat-time">
                  {new Date(threat.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ThreatFeed;
