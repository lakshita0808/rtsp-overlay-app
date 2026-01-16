import React, { useState, useRef, useEffect } from 'react';
import HLS from 'hls.js';
import './VideoPlayer.css';

const VideoPlayer = ({ hlsUrl, onLoadStream, loading }) => {
  const [rtspInput, setRtspInput] = useState('');
  const [volume, setVolume] = useState(1);
  const videoRef = useRef(null);
  const hlsRef = useRef(null);

  useEffect(() => {
    if (hlsUrl && videoRef.current) {
      // If HLS.js is available and URL is HLS
      if (HLS.isSupported() && hlsUrl.endsWith('.m3u8')) {
        if (hlsRef.current) {
          hlsRef.current.destroy();
        }
        const hls = new HLS();
        hlsRef.current = hls;
        hls.loadSource(hlsUrl);
        hls.attachMedia(videoRef.current);
      } else {
        // For direct video formats or fallback
        videoRef.current.src = hlsUrl;
      }
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
      }
    };
  }, [hlsUrl]);

  const handleLoadStream = () => {
    if (rtspInput.trim()) {
      onLoadStream(rtspInput);
      setRtspInput('');
    }
  };
  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handleVolumeChange = (e) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (videoRef.current) {
      videoRef.current.volume = vol;
    }
  };

  return (
    <div className="video-player">
      <div className="stream-input">
        <input
          type="text"
          placeholder="Enter RTSP URL (e.g., rtsp://example.com/stream)"
          value={rtspInput}
          onChange={(e) => setRtspInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleLoadStream()}
        />
        <button onClick={handleLoadStream} disabled={loading}>
          {loading ? 'Loading...' : 'Load Stream'}
        </button>
      </div>

      <div className="video-container">
        <video
          ref={videoRef}
          className="video-element"
          controls={false}
          crossOrigin="anonymous"
        />
        {!hlsUrl && (
          <div className="video-placeholder">
            <p>Enter an RTSP URL above to load a livestream</p>
          </div>
        )}
      </div>

      <div className="controls">
        <button className="play-btn" onClick={handlePlay} disabled={!hlsUrl}>
          ▶ Play
        </button>
        <button className="pause-btn" onClick={handlePause} disabled={!hlsUrl}>
          ⏸ Pause
        </button>
        <div className="volume-control">
          <label htmlFor="volume">Volume:</label>
          <input
            id="volume"
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={handleVolumeChange}
          />
          <span>{Math.round(volume * 100)}%</span>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
