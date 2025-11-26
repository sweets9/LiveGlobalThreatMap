import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import './ThreatMap.css';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom icons for different severity levels
const createThreatIcon = (severity) => {
  const colors = {
    low: '#4CAF50',
    medium: '#FFC107',
    high: '#FF9800',
    critical: '#F44336'
  };

  return L.divIcon({
    className: 'threat-marker',
    html: `<div style="background-color: ${colors[severity]}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px ${colors[severity]};"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
};

function AnimatedLines({ threats }) {
  const map = useMap();

  useEffect(() => {
    threats.forEach((threat, index) => {
      // Only animate recent threats (last 10)
      if (index < threats.length - 10) return;

      const latlngs = [
        [threat.source.lat, threat.source.lon],
        [threat.target.lat, threat.target.lon]
      ];

      const severityColors = {
        low: '#4CAF50',
        medium: '#FFC107',
        high: '#FF9800',
        critical: '#F44336'
      };

      const polyline = L.polyline(latlngs, {
        color: severityColors[threat.severity],
        weight: 2,
        opacity: 0.6,
        dashArray: '5, 10',
        className: 'threat-line'
      }).addTo(map);

      // Remove line after animation
      setTimeout(() => {
        map.removeLayer(polyline);
      }, 3000);
    });
  }, [threats, map]);

  return null;
}

function ThreatMap({ threats }) {
  const recentThreats = threats.slice(-20);

  return (
    <div className="threat-map-container">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
        minZoom={2}
        maxZoom={10}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <AnimatedLines threats={recentThreats} />

        {recentThreats.map((threat) => (
          <React.Fragment key={threat.id}>
            <Marker
              position={[threat.source.lat, threat.source.lon]}
              icon={createThreatIcon(threat.severity)}
            >
              <Popup>
                <div className="threat-popup">
                  <h3>{threat.type}</h3>
                  <p><strong>Source:</strong> {threat.source.country}</p>
                  <p><strong>Target:</strong> {threat.target.country}</p>
                  <p><strong>Severity:</strong> <span className={`severity-${threat.severity}`}>{threat.severity.toUpperCase()}</span></p>
                  <p><strong>Time:</strong> {new Date(threat.timestamp).toLocaleTimeString()}</p>
                </div>
              </Popup>
            </Marker>

            <Marker
              position={[threat.target.lat, threat.target.lon]}
              icon={createThreatIcon(threat.severity)}
            >
              <Popup>
                <div className="threat-popup">
                  <h3>Target Location</h3>
                  <p><strong>Country:</strong> {threat.target.country}</p>
                  <p><strong>Attack Type:</strong> {threat.type}</p>
                  <p><strong>Severity:</strong> <span className={`severity-${threat.severity}`}>{threat.severity.toUpperCase()}</span></p>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  );
}

export default ThreatMap;
