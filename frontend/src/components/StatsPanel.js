import React from 'react';
import './StatsPanel.css';

function StatsPanel({ stats, threatCount }) {
  if (!stats) {
    return (
      <div className="stats-panel">
        <h2>Statistics</h2>
        <p className="loading">Loading statistics...</p>
      </div>
    );
  }

  const topThreats = Object.entries(stats.byType || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const topCountries = Object.entries(stats.byCountry || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <div className="stats-panel">
      <h2>Live Statistics</h2>

      <div className="stat-card">
        <div className="stat-value">{threatCount}</div>
        <div className="stat-label">Active Threats</div>
      </div>

      <div className="stat-section">
        <h3>Severity Distribution</h3>
        <div className="severity-bars">
          {Object.entries(stats.bySeverity || {}).map(([severity, count]) => (
            <div key={severity} className="severity-bar">
              <div className="severity-info">
                <span className={`severity-label severity-${severity}`}>
                  {severity.toUpperCase()}
                </span>
                <span className="severity-count">{count}</span>
              </div>
              <div className="bar-container">
                <div
                  className={`bar bar-${severity}`}
                  style={{ width: `${(count / stats.total) * 100}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="stat-section">
        <h3>Top Attack Types</h3>
        <div className="list">
          {topThreats.map(([type, count]) => (
            <div key={type} className="list-item">
              <span className="list-label">{type}</span>
              <span className="list-value">{count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stat-section">
        <h3>Most Targeted Countries</h3>
        <div className="list">
          {topCountries.map(([country, count]) => (
            <div key={country} className="list-item">
              <span className="list-label">{country}</span>
              <span className="list-value">{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StatsPanel;
