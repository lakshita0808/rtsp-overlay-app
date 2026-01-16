import React, { useState } from 'react';
import './OverlayManager.css';

const OverlayManager = ({
  overlays,
  selectedOverlay,
  onCreateOverlay,
  onUpdateOverlay,
  onDeleteOverlay,
  onSelectOverlay,
}) => {
  const [formData, setFormData] = useState({
    type: 'text',
    text: '',
    imageUrl: '',
    x: 10,
    y: 10,
    width: 200,
    height: 50,
    color: '#000000',
    fontSize: 16,
    zIndex: 1,
    opacity: 1,
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'fontSize' || name === 'zIndex' || name === 'x' || name === 'y' || name === 'width' || name === 'height' 
        ? parseInt(value) || 0 
        : name === 'opacity' 
        ? parseFloat(value) || 0 
        : value,
    });
  };

  const handleTypeChange = (e) => {
    setFormData({ ...formData, type: e.target.value });
  };

  const handleCreateOverlay = () => {
    if (formData.type === 'text' && !formData.text.trim()) {
      alert('Please enter text for text overlay');
      return;
    }
    if (formData.type === 'image' && !formData.imageUrl.trim()) {
      alert('Please enter image URL');
      return;
    }

    onCreateOverlay({
      type: formData.type,
      text: formData.text,
      imageUrl: formData.imageUrl,
      x: formData.x,
      y: formData.y,
      width: formData.width,
      height: formData.height,
      color: formData.color,
      fontSize: formData.fontSize,
      zIndex: formData.zIndex,
      opacity: formData.opacity,
    });

    // Reset form
    setFormData({
      type: 'text',
      text: '',
      imageUrl: '',
      x: 10,
      y: 10,
      width: 200,
      height: 50,
      color: '#000000',
      fontSize: 16,
      zIndex: 1,
      opacity: 1,
    });
  };

  const handleEditOverlay = () => {
    if (!selectedOverlay) return;

    const updateData = {
      type: formData.type,
      text: formData.text,
      imageUrl: formData.imageUrl,
      x: formData.x,
      y: formData.y,
      width: formData.width,
      height: formData.height,
      color: formData.color,
      fontSize: formData.fontSize,
      zIndex: formData.zIndex,
      opacity: formData.opacity,
    };

    onUpdateOverlay(selectedOverlay._id, updateData);
    setIsEditing(false);
  };

  const handleSelectOverlay = (overlay) => {
    onSelectOverlay(overlay);
    setFormData({
      type: overlay.type,
      text: overlay.text || '',
      imageUrl: overlay.imageUrl || '',
      x: overlay.x,
      y: overlay.y,
      width: overlay.width,
      height: overlay.height,
      color: overlay.color || '#000000',
      fontSize: overlay.fontSize || 16,
      zIndex: overlay.zIndex || 1,
      opacity: overlay.opacity || 1,
    });
    setIsEditing(false);
  };

  const handleDelete = (overlayId) => {
    if (window.confirm('Are you sure you want to delete this overlay?')) {
      onDeleteOverlay(overlayId);
    }
  };

  return (
    <div className="overlay-manager">
      <h2>Overlay Manager</h2>

      <div className="form-section">
        <h3>{isEditing && selectedOverlay ? 'Edit Overlay' : 'Create New Overlay'}</h3>

        <div className="form-group">
          <label>Overlay Type</label>
          <select value={formData.type} onChange={handleTypeChange} disabled={isEditing && selectedOverlay}>
            <option value="text">Text</option>
            <option value="image">Image</option>
          </select>
        </div>

        {formData.type === 'text' ? (
          <div className="form-group">
            <label>Text</label>
            <textarea
              name="text"
              value={formData.text}
              onChange={handleInputChange}
              placeholder="Enter overlay text"
              rows="3"
            />
          </div>
        ) : (
          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/image.png"
            />
          </div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label>X Position</label>
            <input type="number" name="x" value={formData.x} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Y Position</label>
            <input type="number" name="y" value={formData.y} onChange={handleInputChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Width</label>
            <input type="number" name="width" value={formData.width} onChange={handleInputChange} />
          </div>
          <div className="form-group">
            <label>Height</label>
            <input type="number" name="height" value={formData.height} onChange={handleInputChange} />
          </div>
        </div>

        {formData.type === 'text' && (
          <>
            <div className="form-row">
              <div className="form-group">
                <label>Text Color</label>
                <input type="color" name="color" value={formData.color} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Font Size</label>
                <input type="number" name="fontSize" value={formData.fontSize} onChange={handleInputChange} min="8" max="72" />
              </div>
            </div>
          </>
        )}

        <div className="form-row">
          <div className="form-group">
            <label>Z-Index</label>
            <input type="number" name="zIndex" value={formData.zIndex} onChange={handleInputChange} min="0" max="1000" />
          </div>
          <div className="form-group">
            <label>Opacity</label>
            <input type="number" name="opacity" value={formData.opacity} onChange={handleInputChange} min="0" max="1" step="0.1" />
          </div>
        </div>

        <div className="button-group">
          {!isEditing || !selectedOverlay ? (
            <button className="btn-create" onClick={handleCreateOverlay}>
              Create Overlay
            </button>
          ) : (
            <>
              <button className="btn-save" onClick={handleEditOverlay}>
                Save Changes
              </button>
              <button className="btn-cancel" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      <div className="overlays-list">
        <h3>Overlays ({overlays.length})</h3>
        {overlays.length === 0 ? (
          <p className="empty-message">No overlays yet. Create one above!</p>
        ) : (
          <ul>
            {overlays.map((overlay) => (
              <li
                key={overlay._id}
                className={`overlay-item ${selectedOverlay && selectedOverlay._id === overlay._id ? 'selected' : ''}`}
                onClick={() => handleSelectOverlay(overlay)}
              >
                <div className="overlay-info">
                  <span className="overlay-type">{overlay.type === 'text' ? '📝' : '🖼️'}</span>
                  <span className="overlay-content">
                    {overlay.type === 'text' ? (overlay.text ? overlay.text.substring(0, 20) : 'Text') : 'Image'}
                  </span>
                </div>
                <button
                  className="btn-delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(overlay._id);
                  }}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {selectedOverlay && (
        <button
          className="btn-edit"
          onClick={() => {
            setIsEditing(true);
          }}
        >
          ✏️ Edit Selected
        </button>
      )}
    </div>
  );
};

export default OverlayManager;
