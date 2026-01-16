import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import VideoPlayer from './components/VideoPlayer';
import OverlayManager from './components/OverlayManager';
import OverlayCanvas from './components/OverlayCanvas';

const API_BASE_URL = 'http://localhost:3001/api';

function App() {
  const [overlays, setOverlays] = useState([]);
  // eslint-disable-next-line no-unused-vars
  const [rtspUrl, setRtspUrl] = useState('');
  const [hlsUrl, setHlsUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedOverlay, setSelectedOverlay] = useState(null);

  // Fetch overlays from backend
  const fetchOverlays = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/overlays`);
      setOverlays(response.data);
    } catch (err) {
      console.error('Error fetching overlays:', err);
      setError('Failed to fetch overlays');
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchOverlays();
  }, []);

  // Create new overlay
  const handleCreateOverlay = async (overlayData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/overlays`, overlayData);
      setOverlays([...overlays, response.data]);
      setError('');
    } catch (err) {
      console.error('Error creating overlay:', err);
      setError('Failed to create overlay');
    }
  };

  // Update overlay
  const handleUpdateOverlay = async (overlayId, overlayData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/overlays/${overlayId}`, overlayData);
      setOverlays(overlays.map(o => o._id === overlayId ? response.data : o));
      setSelectedOverlay(null);
      setError('');
    } catch (err) {
      console.error('Error updating overlay:', err);
      setError('Failed to update overlay');
    }
  };

  // Delete overlay
  const handleDeleteOverlay = async (overlayId) => {
    try {
      await axios.delete(`${API_BASE_URL}/overlays/${overlayId}`);
      setOverlays(overlays.filter(o => o._id !== overlayId));
      setSelectedOverlay(null);
      setError('');
    } catch (err) {
      console.error('Error deleting overlay:', err);
      setError('Failed to delete overlay');
    }
  };

  // Load RTSP stream with backend conversion
  const handleLoadStream = async (url) => {
    setLoading(true);
    try {
      setRtspUrl(url);
      
      // Send RTSP URL to backend for processing
      const response = await axios.post(`${API_BASE_URL}/stream/convert`, {
        rtsp_url: url,
        stream_id: 'default'
      });
      
      // Backend returns the stream URL (direct or converted)
      if (response.data.stream_url) {
        setHlsUrl(response.data.stream_url);
        setError('');
      }
    } catch (err) {
      console.error('Error loading stream:', err);
      setError('Failed to load stream. Try an HLS URL (.m3u8) instead of RTSP for browser playback.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>RTSP Livestream Overlay App</h1>
      </header>

      <main className="main-content">
        {error && <div className="error-message">{error}</div>}

        <div className="container">
          <div className="video-section">
            <VideoPlayer 
              hlsUrl={hlsUrl}
              onLoadStream={handleLoadStream}
              loading={loading}
            />
            <OverlayCanvas 
              overlays={overlays}
              onSelectOverlay={setSelectedOverlay}
              selectedOverlay={selectedOverlay}
              onUpdateOverlay={handleUpdateOverlay}
            />
          </div>

          <div className="sidebar">
            <OverlayManager
              overlays={overlays}
              selectedOverlay={selectedOverlay}
              onCreateOverlay={handleCreateOverlay}
              onUpdateOverlay={handleUpdateOverlay}
              onDeleteOverlay={handleDeleteOverlay}
              onSelectOverlay={setSelectedOverlay}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
