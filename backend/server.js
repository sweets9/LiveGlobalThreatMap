const express = require('express');
const cors = require('cors');
const WebSocket = require('ws');
const http = require('http');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Create HTTP server
const server = http.createServer(app);

// WebSocket server
const wss = new WebSocket.Server({ server });

// Threat types
const THREAT_TYPES = [
  'DDoS Attack',
  'Malware Distribution',
  'Phishing Campaign',
  'Data Breach',
  'Ransomware',
  'SQL Injection',
  'Port Scan',
  'Brute Force',
  'Zero-Day Exploit'
];

// Countries with coordinates
const LOCATIONS = [
  { country: 'USA', lat: 37.0902, lon: -95.7129, code: 'US' },
  { country: 'China', lat: 35.8617, lon: 104.1954, code: 'CN' },
  { country: 'Russia', lat: 61.5240, lon: 105.3188, code: 'RU' },
  { country: 'Germany', lat: 51.1657, lon: 10.4515, code: 'DE' },
  { country: 'UK', lat: 55.3781, lon: -3.4360, code: 'GB' },
  { country: 'France', lat: 46.2276, lon: 2.2137, code: 'FR' },
  { country: 'Japan', lat: 36.2048, lon: 138.2529, code: 'JP' },
  { country: 'Brazil', lat: -14.2350, lon: -51.9253, code: 'BR' },
  { country: 'India', lat: 20.5937, lon: 78.9629, code: 'IN' },
  { country: 'Canada', lat: 56.1304, lon: -106.3468, code: 'CA' },
  { country: 'Australia', lat: -25.2744, lon: 133.7751, code: 'AU' },
  { country: 'South Korea', lat: 35.9078, lon: 127.7669, code: 'KR' },
  { country: 'Mexico', lat: 23.6345, lon: -102.5528, code: 'MX' },
  { country: 'Spain', lat: 40.4637, lon: -3.7492, code: 'ES' },
  { country: 'Italy', lat: 41.8719, lon: 12.5674, code: 'IT' },
  { country: 'Netherlands', lat: 52.1326, lon: 5.2913, code: 'NL' },
  { country: 'Sweden', lat: 60.1282, lon: 18.6435, code: 'SE' },
  { country: 'Singapore', lat: 1.3521, lon: 103.8198, code: 'SG' },
  { country: 'Israel', lat: 31.0461, lon: 34.8516, code: 'IL' },
  { country: 'UAE', lat: 23.4241, lon: 53.8478, code: 'AE' }
];

// Severity levels
const SEVERITY_LEVELS = ['low', 'medium', 'high', 'critical'];

// Store active threats
let activeThreats = [];

// Generate random threat
function generateThreat() {
  const source = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
  const target = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];

  return {
    id: uuidv4(),
    type: THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)],
    source: source,
    target: target,
    severity: SEVERITY_LEVELS[Math.floor(Math.random() * SEVERITY_LEVELS.length)],
    timestamp: new Date().toISOString(),
    active: true
  };
}

// Broadcast threat to all connected clients
function broadcastThreat(threat) {
  const message = JSON.stringify({ type: 'threat', data: threat });
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

// Generate threats periodically
setInterval(() => {
  const threat = generateThreat();
  activeThreats.push(threat);

  // Keep only last 100 threats
  if (activeThreats.length > 100) {
    activeThreats = activeThreats.slice(-100);
  }

  broadcastThreat(threat);
}, 2000); // New threat every 2 seconds

// WebSocket connection handler
wss.on('connection', (ws) => {
  console.log('New client connected');

  // Send recent threats to new client
  ws.send(JSON.stringify({
    type: 'init',
    data: activeThreats.slice(-20) // Send last 20 threats
  }));

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// REST API endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/threats', (req, res) => {
  res.json({
    threats: activeThreats.slice(-50), // Return last 50 threats
    total: activeThreats.length
  });
});

app.get('/api/stats', (req, res) => {
  const stats = {
    total: activeThreats.length,
    byType: {},
    bySeverity: {},
    byCountry: {}
  };

  activeThreats.forEach(threat => {
    // Count by type
    stats.byType[threat.type] = (stats.byType[threat.type] || 0) + 1;

    // Count by severity
    stats.bySeverity[threat.severity] = (stats.bySeverity[threat.severity] || 0) + 1;

    // Count by target country
    stats.byCountry[threat.target.country] = (stats.byCountry[threat.target.country] || 0) + 1;
  });

  res.json(stats);
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`WebSocket server ready`);
});
