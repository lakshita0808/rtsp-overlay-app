# RTSP Livestream Overlay Application

A full-stack web application for streaming RTSP/HLS sources with real-time custom overlay management. Create, position, and customize text and image overlays directly on your livestream.

---

## Features

### Video Streaming
- Load and play RTSP/HLS streams
- Play/Pause controls
- Volume adjustment (0-100%)
- Real-time stream loading

### Text Overlays
- Create unlimited text overlays
- Edit text content in real-time
- Customize colors, fonts, sizes
- Position and resize with drag-and-drop
- Control opacity and z-index layering
- Delete overlays

### Image Overlays
- Add images via URL
- Position, resize, rotate
- Control opacity and layering
- Real-time updates

### Persistence
- MongoDB storage for all overlays
- Auto-save on every change
- Load saved configurations

---

## Prerequisites

Before starting, ensure you have installed:
- **Python 3.8+** - For the backend
- **Node.js 16+** - For the frontend
- **npm 8+** - For package management
- **MongoDB 4.4+** - For database

### Check Versions
```bash
python3 --version # Should show 3.8+
node --version # Should show 16+
npm --version # Should show 8+
```

---

## Quick Start (5 minutes)

### 1. Start MongoDB
```bash
# Docker (recommended)
docker run -d --name mongodb -p 27017:27017 mongo:latest

# Or macOS (Homebrew)
brew services start mongodb-community
```

### 2. Start Backend (Terminal 1)
```bash
cd backend
pip install -r requirements.txt
python3 app.py
```
 Backend running at `http://localhost:3001`

### 3. Start Frontend (Terminal 2)
```bash
cd frontend
npm install
npm start
```
 Frontend running at `http://localhost:3000`

### 4. Open in Browser
```
http://localhost:3000
```

---

## Setup Instructions

### Complete Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create .env file (optional)
echo "MONGO_URI=mongodb://localhost:27017/" > .env
echo "DB_NAME=overlay_app" >> .env

# Start the Flask application
python3 app.py
```

### Complete Frontend Setup
```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Start development server
npm start

# (Optional) Build for production
npm run build
```

### Verify Setup
```bash
# Test backend health
curl http://localhost:3001/api/health

# Test frontend (should return HTML)
curl http://localhost:3000
```

---

## How to Provide/Change RTSP URL

### Method 1: Via Web Interface (Easiest)
1. Open `http://localhost:3000` in browser
2. Find the "Stream Input" section at the top
3. Enter your RTSP URL:
 ```
 rtsp://example.com/live/stream
 ```
4. Click "Load Stream"
5. Click "Play" to start playback

### Method 2: Using Test URLs
We've provided a demo RTSP URL for testing:
```
rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mov
```

### Method 3: Using HLS URLs (Recommended for Browsers)
Browsers work better with HLS format. Example:
```
https://bitdash-a.akamaihd.net/content/MI201109210084_1/m3u8s/f08e80da-bf1d-45f6-9798-42fb137e0ff9.m3u8
```

### Supported Formats
- **RTSP**: `rtsp://example.com/stream` (may need server-side conversion)
- **HLS**: `http://example.com/stream.m3u8` (works directly)
- **MJPEG**: `http://example.com/stream.mjpg` (works directly)

---

## API Documentation

See `API_DOCUMENTATION.md` for complete API reference with detailed examples in cURL, JavaScript, and Python.

### Quick API Reference

**Base URL**: `http://localhost:3001/api`

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/health` | Check backend status |
| POST | `/api/overlays` | Create new overlay |
| GET | `/api/overlays` | Get all overlays |
| GET | `/api/overlays/:id` | Get single overlay |
| PUT | `/api/overlays/:id` | Update overlay |
| DELETE | `/api/overlays/:id` | Delete overlay |
| DELETE | `/api/overlays` | Delete all overlays |

### Create Text Overlay (Example)
```bash
curl -X POST http://localhost:3001/api/overlays \
 -H "Content-Type: application/json" \
 -d '{
 "type": "text",
 "text": "Hello World",
 "x": 10,
 "y": 10,
 "width": 200,
 "height": 50,
 "color": "#FF0000",
 "fontSize": 24,
 "opacity": 1,
 "zIndex": 1
 }'
```

---

## User Guide

See `USER_GUIDE.md` for detailed instructions on:
- Getting started
- Creating overlays
- Positioning and customizing overlays
- Managing livestream playback
- Tips and tricks
- Troubleshooting

### Quick Start

1. **Load a Stream**
 - Enter RTSP/HLS URL in the input field
 - Click "Load Stream"
 - Click "Play"

2. **Create an Overlay**
 - Select overlay type (Text or Image)
 - Enter content
 - Click "Create Overlay"

3. **Position Overlay**
 - Click and drag to move
 - Drag corners to resize

4. **Delete Overlay**
 - Click overlay and click "Delete"

---

## Project Structure

```
rtsp-overlay-app/
 backend/
 app.py # Flask API server
 requirements.txt # Python dependencies
 .env # Environment variables

 frontend/
 public/
 index.html # HTML entry point
 src/
 App.js # Main React component
 index.js # React entry point
 components/
 VideoPlayer.js # Video player component
 OverlayManager.js # Overlay CRUD
 OverlayCanvas.js # Interactive canvas
 [CSS files]
 package.json
 .gitignore

 README.md # This file
 API_DOCUMENTATION.md # Detailed API reference
 USER_GUIDE.md # User instructions
```

---

## Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Backend | Flask | 3.0.0 |
| Language | Python | 3.8+ |
| Database | MongoDB | 4.4+ |
| Frontend | React | 18.2.0 |
| HTTP Client | Axios | 1.6.0 |

---

## Troubleshooting

### "Port 3001 already in use"
```bash
lsof -i :3001
kill -9 <PID>
```

### "MongoDB connection failed"
```bash
# Start MongoDB
docker run -d --name mongodb -p 27017:27017 mongo:latest
```

### "npm start fails"
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### "RTSP stream won't play"
- Use HLS (.m3u8) format instead for browser playback
- RTSP requires server-side conversion

---

## Getting Started Checklist

- [ ] MongoDB is running
- [ ] Backend is running on port 3001
- [ ] Frontend is running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Can load a stream
- [ ] Can create an overlay
- [ ] Overlay is saved automatically

---

**Status: Production Ready** 

Created: January 16, 2026
Version: 1.0.0
