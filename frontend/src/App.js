import React, { useState, useEffect } from 'react';
import ThreatMap from './components/ThreatMap';
import StatsPanel from './components/StatsPanel';
import ThreatFeed from './components/ThreatFeed';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';
const WS_URL = process.env.REACT_APP_WS_URL || 'ws://localhost:3001';

function App() {
  const [threats, setThreats] = useState([]);
  const [stats, setStats] = useState(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let ws;

    const connect = () => {
      ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        console.log('Connected to WebSocket');
        setConnected(true);
      };

      ws.onmessage = (event) => {
        const message = JSON.parse(event.data);

        if (message.type === 'init') {
          setThreats(message.data);
        } else if (message.type === 'threat') {
          setThreats(prev => [...prev.slice(-99), message.data]);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnected(false);
      };

      ws.onclose = () => {
        console.log('Disconnected from WebSocket');
        setConnected(false);
        // Reconnect after 3 seconds
        setTimeout(connect, 3000);
      };
    };

    connect();

    // Fetch stats periodically
    const statsInterval = setInterval(async () => {
      try {
        const response = await fetch(`${API_URL}/api/stats`);
        const data = await response.json();
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    }, 5000);

    return () => {
      if (ws) {
        ws.close();
      }
      clearInterval(statsInterval);
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Live Global Threat Map</h1>
        <div className={`status ${connected ? 'connected' : 'disconnected'}`}>
          <div className="status-dot"></div>
          <span>{connected ? 'Live' : 'Reconnecting...'}</span>
        </div>
      </header>

      <div className="content">
        <div className="main-panel">
          <ThreatMap threats={threats} />
        </div>

        <div className="side-panel">
          <StatsPanel stats={stats} threatCount={threats.length} />
          <ThreatFeed threats={threats.slice(-10).reverse()} />
        </div>
      </div>
    </div>
  );
}

export default App;
