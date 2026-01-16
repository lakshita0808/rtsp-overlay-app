import React, { useState } from 'react';
import './OverlayCanvas.css';

const OverlayCanvas = ({ overlays, onSelectOverlay, selectedOverlay, onUpdateOverlay }) => {
  const [draggingOverlay, setDraggingOverlay] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizingOverlay, setResizingOverlay] = useState(null);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0 });

  const canvasRef = React.useRef(null);

  const handleMouseDown = (e, overlay, action = 'move') => {
    e.preventDefault();
    e.stopPropagation();

    if (action === 'move') {
      onSelectOverlay(overlay);
      setDraggingOverlay(overlay._id);
      
      const rect = canvasRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left - overlay.x,
        y: e.clientY - rect.top - overlay.y,
      });
    } else if (action === 'resize') {
      setResizingOverlay(overlay._id);
      setResizeStart({
        x: e.clientX,
        y: e.clientY,
        width: overlay.width,
        height: overlay.height,
      });
    }
  };

  const handleMouseMove = (e) => {
    if (draggingOverlay) {
      const rect = canvasRef.current.getBoundingClientRect();
      const newX = Math.max(0, e.clientX - rect.left - dragOffset.x);
      const newY = Math.max(0, e.clientY - rect.top - dragOffset.y);

      const overlay = overlays.find(o => o._id === draggingOverlay);
      if (overlay) {
        onUpdateOverlay(draggingOverlay, { x: newX, y: newY });
      }
    } else if (resizingOverlay) {
      const overlay = overlays.find(o => o._id === resizingOverlay);
      if (overlay) {
        const deltaX = e.clientX - resizeStart.x;
        const deltaY = e.clientY - resizeStart.y;

        const newWidth = Math.max(50, resizeStart.width + deltaX);
        const newHeight = Math.max(50, resizeStart.height + deltaY);

        onUpdateOverlay(resizingOverlay, { width: newWidth, height: newHeight });
      }
    }
  };

  const handleMouseUp = () => {
    setDraggingOverlay(null);
    setResizingOverlay(null);
  };

  React.useEffect(() => {
    if (draggingOverlay || resizingOverlay) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draggingOverlay, resizingOverlay, dragOffset, resizeStart, overlays]);

  return (
    <div className="overlay-canvas" ref={canvasRef}>
      {overlays.map((overlay) => (
        <div
          key={overlay._id}
          className={`overlay-element ${selectedOverlay && selectedOverlay._id === overlay._id ? 'selected' : ''}`}
          style={{
            left: `${overlay.x}px`,
            top: `${overlay.y}px`,
            width: `${overlay.width}px`,
            height: `${overlay.height}px`,
            zIndex: overlay.zIndex || 1,
            opacity: overlay.opacity || 1,
            cursor: draggingOverlay === overlay._id ? 'grabbing' : 'grab',
          }}
          onMouseDown={(e) => handleMouseDown(e, overlay, 'move')}
          onClick={(e) => {
            e.stopPropagation();
            onSelectOverlay(overlay);
          }}
        >
          {overlay.type === 'text' ? (
            <div
              className="overlay-text"
              style={{
                color: overlay.color || '#000000',
                fontSize: `${overlay.fontSize || 16}px`,
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                wordWrap: 'break-word',
                padding: '5px',
              }}
            >
              {overlay.text}
            </div>
          ) : (
            <img
              src={overlay.imageUrl}
              alt="overlay"
              className="overlay-image"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={(e) => {
                e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50" y="50" text-anchor="middle" dy=".3em" fill="%23999" font-size="12"%3EImage Error%3C/text%3E%3C/svg%3E';
              }}
            />
          )}

          {selectedOverlay && selectedOverlay._id === overlay._id && (
            <div
              className="resize-handle"
              onMouseDown={(e) => handleMouseDown(e, overlay, 'resize')}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default OverlayCanvas;
