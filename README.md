# Live Global Threat Map

A real-time cybersecurity threat visualization platform that displays global cyber threats on an interactive map with live updates via WebSocket.

![Live Global Threat Map](https://img.shields.io/badge/status-active-success)
![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)
![React](https://img.shields.io/badge/react-18.2.0-blue)

## Features

- **Real-time Threat Visualization**: Live threat data displayed on an interactive world map
- **WebSocket Updates**: Instant threat notifications via WebSocket connection
- **Interactive Map**: Powered by Leaflet.js with animated threat paths
- **Threat Analytics**: Live statistics and severity distribution
- **Threat Feed**: Real-time scrolling feed of latest threats
- **Simulated Data**: Built-in threat simulator for demonstration purposes
- **Docker Support**: Easy deployment with Docker Compose

## Tech Stack

### Frontend
- React 18
- Leaflet & React-Leaflet (interactive maps)
- Recharts (data visualization)
- WebSocket client

### Backend
- Node.js & Express
- WebSocket (ws library)
- REST API

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Docker & Docker Compose** (optional, for containerized setup) - [Download](https://www.docker.com/)

## Local Setup

### Option 1: Traditional Setup (npm)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LiveGlobalThreatMap
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will start on `http://localhost:3001`

4. **In a new terminal, start the frontend**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will start on `http://localhost:3000`

5. **Open your browser**
   Navigate to `http://localhost:3000` to see the application

### Option 2: Docker Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd LiveGlobalThreatMap
   ```

2. **Build and start containers**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:3001`

4. **Stop containers**
   ```bash
   docker-compose down
   ```

## Project Structure

```
LiveGlobalThreatMap/
├── backend/                 # Backend API server
│   ├── server.js           # Express server with WebSocket
│   ├── package.json        # Backend dependencies
│   ├── Dockerfile          # Backend Docker config
│   └── .env.example        # Environment variables template
├── frontend/               # React frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── ThreatMap.js      # Map visualization
│   │   │   ├── StatsPanel.js     # Statistics panel
│   │   │   └── ThreatFeed.js     # Live threat feed
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   ├── package.json       # Frontend dependencies
│   ├── Dockerfile         # Frontend Docker config
│   └── .env.example       # Environment variables template
├── docker-compose.yml     # Docker Compose configuration
├── package.json           # Root package.json for scripts
└── README.md             # This file
```

## API Endpoints

### REST API

- `GET /api/health` - Health check endpoint
- `GET /api/threats` - Get recent threats (last 50)
- `GET /api/stats` - Get threat statistics

### WebSocket

Connect to `ws://localhost:3001` for real-time threat updates:

**Message Types:**
- `init` - Initial threat data sent on connection
- `threat` - New threat event

**Example message:**
```json
{
  "type": "threat",
  "data": {
    "id": "uuid",
    "type": "DDoS Attack",
    "source": { "country": "USA", "lat": 37.0902, "lon": -95.7129, "code": "US" },
    "target": { "country": "China", "lat": 35.8617, "lon": 104.1954, "code": "CN" },
    "severity": "high",
    "timestamp": "2024-01-01T12:00:00.000Z"
  }
}
```

## Threat Types

The simulator generates the following threat types:
- DDoS Attack
- Malware Distribution
- Phishing Campaign
- Data Breach
- Ransomware
- SQL Injection
- Port Scan
- Brute Force
- Zero-Day Exploit

## Severity Levels

- **Low** (Green)
- **Medium** (Yellow)
- **High** (Orange)
- **Critical** (Red)

## Configuration

### Backend Environment Variables

Create `backend/.env` from `backend/.env.example`:

```env
PORT=3001
NODE_ENV=development
```

### Frontend Environment Variables

Create `frontend/.env` from `frontend/.env.example`:

```env
REACT_APP_API_URL=http://localhost:3001
REACT_APP_WS_URL=ws://localhost:3001
```

## Development

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Building for Production

```bash
# Build frontend
cd frontend
npm run build

# Start production server
cd ../backend
npm start
```

## Customization

### Adjusting Threat Frequency

Edit `backend/server.js` and modify the interval:

```javascript
setInterval(() => {
  const threat = generateThreat();
  // ...
}, 2000); // Change 2000 to your desired interval in milliseconds
```

### Adding New Locations

Edit the `LOCATIONS` array in `backend/server.js`:

```javascript
const LOCATIONS = [
  { country: 'Country Name', lat: 0.0, lon: 0.0, code: 'CC' },
  // Add more locations
];
```

### Customizing Map Style

The map uses CartoDB Dark theme. To change it, edit `frontend/src/components/ThreatMap.js`:

```javascript
<TileLayer
  url="YOUR_TILE_PROVIDER_URL"
/>
```

Popular alternatives:
- Light theme: `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png`
- OpenStreetMap: `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`

## Troubleshooting

### Port Already in Use

If ports 3000 or 3001 are already in use:

1. Change the ports in the respective files:
   - Backend: `backend/.env` (PORT variable)
   - Frontend: `frontend/.env` (REACT_APP_API_URL)
   - Docker: `docker-compose.yml` (ports section)

### WebSocket Connection Failed

1. Ensure the backend is running
2. Check that the WebSocket URL in frontend matches the backend URL
3. Check browser console for error messages
4. Verify firewall settings

### Map Not Displaying

1. Check browser console for errors
2. Ensure Leaflet CSS is loaded (check `frontend/public/index.html`)
3. Verify internet connection (map tiles are loaded from external source)

## Performance Optimization

### For Production

1. **Enable compression** in the backend
2. **Limit active threats** in memory
3. **Use environment variables** for configuration
4. **Consider using Redis** for threat storage at scale

### For Development

- Use `npm run dev` for hot-reloading
- Open browser DevTools Network tab to monitor WebSocket traffic
- Monitor backend console for connection logs

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue in the GitHub repository.

## Roadmap

- [ ] Add authentication
- [ ] Implement threat history database
- [ ] Add filtering by threat type and severity
- [ ] Export threat data to CSV/JSON
- [ ] Add sound notifications
- [ ] Mobile responsive design improvements
- [ ] Add more threat types and data sources
- [ ] Implement user-configurable alerts

## Acknowledgments

- Map tiles by [CartoDB](https://carto.com/)
- Map library: [Leaflet](https://leafletjs.com/)
- Icons and markers: [Leaflet](https://leafletjs.com/)
