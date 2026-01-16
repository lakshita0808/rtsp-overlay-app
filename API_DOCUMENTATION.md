# API Documentation

## Overview

The RTSP Overlay Application backend provides a RESTful API for managing overlay configurations. All endpoints return JSON responses and support CORS.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently, the API does not require authentication. Future versions may include:
- JWT token-based authentication
- API key authentication
- User-based access control

## Response Format

All responses follow a consistent JSON structure:

**Success Response** (2xx status):
```json
{
 "data": {}, // Resource data or null
 "message": "Success message" // Optional
}
```

**Error Response** (4xx, 5xx status):
```json
{
 "error": "Error description"
}
```

## Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Backend error |

## Endpoints

### 1. Create Overlay

Create a new overlay on the livestream.

**Endpoint**: `POST /overlays`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body - Text Overlay**:
```json
{
 "type": "text",
 "text": "LIVE BROADCAST",
 "x": 50,
 "y": 20,
 "width": 300,
 "height": 60,
 "color": "#FF0000",
 "fontSize": 24,
 "zIndex": 2,
 "opacity": 1.0
}
```

**Request Body - Image Overlay**:
```json
{
 "type": "image",
 "imageUrl": "https://example.com/logo.png",
 "x": 20,
 "y": 20,
 "width": 150,
 "height": 100,
 "zIndex": 1,
 "opacity": 0.8
}
```

**Response** (201 Created):
```json
{
 "_id": "65a1234567890abcdef12345",
 "type": "text",
 "text": "LIVE BROADCAST",
 "x": 50,
 "y": 20,
 "width": 300,
 "height": 60,
 "color": "#FF0000",
 "fontSize": 24,
 "zIndex": 2,
 "opacity": 1.0,
 "imageUrl": "",
 "created_at": "2024-01-15T10:30:00Z"
}
```

**Error Examples**:
```json
// Missing required field
{
 "error": "Missing required fields"
}

// Invalid type
{
 "error": "Invalid overlay type"
}

// Missing text for text overlay
{
 "error": "Text field required for text overlay"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/overlays \
 -H "Content-Type: application/json" \
 -d '{
 "type": "text",
 "text": "LIVE",
 "x": 10,
 "y": 10,
 "width": 100,
 "height": 50,
 "color": "#FF0000",
 "fontSize": 20,
 "zIndex": 1,
 "opacity": 1.0
 }'
```

---

### 2. Get All Overlays

Retrieve all overlay configurations.

**Endpoint**: `GET /overlays`

**Query Parameters**: None

**Response** (200 OK):
```json
[
 {
 "_id": "65a1234567890abcdef12345",
 "type": "text",
 "text": "LIVE BROADCAST",
 "x": 50,
 "y": 20,
 "width": 300,
 "height": 60,
 "color": "#FF0000",
 "fontSize": 24,
 "zIndex": 2,
 "opacity": 1.0
 },
 {
 "_id": "65a9876543210fedcba98765",
 "type": "image",
 "imageUrl": "https://example.com/logo.png",
 "x": 20,
 "y": 20,
 "width": 150,
 "height": 100,
 "zIndex": 1,
 "opacity": 0.8
 }
]
```

**cURL Example**:
```bash
curl http://localhost:5000/api/overlays
```

**Response Handling** (JavaScript):
```javascript
async function getAllOverlays() {
 try {
 const response = await fetch('http://localhost:5000/api/overlays');
 const overlays = await response.json();
 console.log(`Found ${overlays.length} overlays`);
 return overlays;
 } catch (error) {
 console.error('Failed to fetch overlays:', error);
 }
}
```

---

### 3. Get Specific Overlay

Retrieve a single overlay by ID.

**Endpoint**: `GET /overlays/:id`

**Path Parameters**:
- `id` (string, required): MongoDB ObjectId of the overlay

**Response** (200 OK):
```json
{
 "_id": "65a1234567890abcdef12345",
 "type": "text",
 "text": "LIVE BROADCAST",
 "x": 50,
 "y": 20,
 "width": 300,
 "height": 60,
 "color": "#FF0000",
 "fontSize": 24,
 "zIndex": 2,
 "opacity": 1.0
}
```

**Error Response** (404 Not Found):
```json
{
 "error": "Overlay not found"
}
```

**cURL Example**:
```bash
curl http://localhost:5000/api/overlays/65a1234567890abcdef12345
```

---

### 4. Update Overlay

Modify an existing overlay's properties.

**Endpoint**: `PUT /overlays/:id`

**Path Parameters**:
- `id` (string, required): MongoDB ObjectId of the overlay

**Request Body** (partial update - include only fields to change):
```json
{
 "x": 100,
 "y": 50,
 "width": 350,
 "opacity": 0.9,
 "text": "UPDATED TEXT"
}
```

**Response** (200 OK):
```json
{
 "_id": "65a1234567890abcdef12345",
 "type": "text",
 "text": "UPDATED TEXT",
 "x": 100,
 "y": 50,
 "width": 350,
 "height": 60,
 "color": "#FF0000",
 "fontSize": 24,
 "zIndex": 2,
 "opacity": 0.9
}
```

**Error Responses**:
```json
// Overlay not found
{
 "error": "Overlay not found"
}

// No fields to update
{
 "error": "No fields to update"
}
```

**cURL Example**:
```bash
curl -X PUT http://localhost:5000/api/overlays/65a1234567890abcdef12345 \
 -H "Content-Type: application/json" \
 -d '{
 "x": 100,
 "y": 50,
 "text": "NEW TEXT"
 }'
```

**JavaScript Example**:
```javascript
async function updateOverlay(overlayId, updates) {
 try {
 const response = await fetch(
 `http://localhost:5000/api/overlays/${overlayId}`,
 {
 method: 'PUT',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify(updates)
 }
 );
 const updated = await response.json();
 console.log('Overlay updated:', updated);
 return updated;
 } catch (error) {
 console.error('Update failed:', error);
 }
}

// Usage
updateOverlay('65a1234567890abcdef12345', {
 x: 100,
 y: 50,
 opacity: 0.8
});
```

---

### 5. Delete Overlay

Remove a specific overlay.

**Endpoint**: `DELETE /overlays/:id`

**Path Parameters**:
- `id` (string, required): MongoDB ObjectId of the overlay

**Response** (200 OK):
```json
{
 "message": "Overlay deleted successfully"
}
```

**Error Response** (404 Not Found):
```json
{
 "error": "Overlay not found"
}
```

**cURL Example**:
```bash
curl -X DELETE http://localhost:5000/api/overlays/65a1234567890abcdef12345
```

---

### 6. Delete All Overlays

Remove all overlays at once.

**Endpoint**: `DELETE /overlays`

**Response** (200 OK):
```json
{
 "message": "Deleted 5 overlays"
}
```

**cURL Example**:
```bash
curl -X DELETE http://localhost:5000/api/overlays
```

**Warning**: This operation cannot be undone. Use with caution.

---

### 7. Health Check

Verify the backend API is running.

**Endpoint**: `GET /health`

**Response** (200 OK):
```json
{
 "status": "ok",
 "message": "Backend is running"
}
```

**cURL Example**:
```bash
curl http://localhost:5000/api/health
```

---

## Data Types & Validation

### Overlay Object

```typescript
interface Overlay {
 _id: string; // MongoDB ObjectId (read-only)
 type: 'text' | 'image'; // Overlay type
 text?: string; // Text content (text overlays only)
 imageUrl?: string; // Image URL (image overlays only)
 x: number; // X position (pixels, >= 0)
 y: number; // Y position (pixels, >= 0)
 width: number; // Width (pixels, > 50)
 height: number; // Height (pixels, > 50)
 color?: string; // Hex color code (text overlays, default: #000000)
 fontSize?: number; // Font size in pixels (text overlays, 8-72)
 zIndex?: number; // Layer order (0-1000, default: 1)
 opacity?: number; // Opacity (0-1, default: 1.0)
}
```

### Validation Rules

| Field | Required | Type | Constraints |
|-------|----------|------|-------------|
| type | Yes | string | 'text' or 'image' |
| x | Yes | number | >= 0 |
| y | Yes | number | >= 0 |
| width | Yes | number | > 50 |
| height | Yes | number | > 50 |
| text | (if type='text') | string | Any length |
| imageUrl | (if type='image') | string | Valid URL |
| color | No | string | Hex code (#RRGGBB) |
| fontSize | No | number | 8-72 |
| zIndex | No | number | 0-1000 |
| opacity | No | number | 0-1 |

---

## Code Examples

### JavaScript/Fetch API

```javascript
const API_BASE = 'http://localhost:5000/api';

// Create overlay
async function createTextOverlay(text, x, y) {
 const response = await fetch(`${API_BASE}/overlays`, {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 type: 'text',
 text: text,
 x: x,
 y: y,
 width: 200,
 height: 50,
 color: '#000000',
 fontSize: 16,
 zIndex: 1,
 opacity: 1.0
 })
 });
 return await response.json();
}

// Get all overlays
async function getAllOverlays() {
 const response = await fetch(`${API_BASE}/overlays`);
 return await response.json();
}

// Update overlay
async function moveOverlay(id, newX, newY) {
 const response = await fetch(`${API_BASE}/overlays/${id}`, {
 method: 'PUT',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ x: newX, y: newY })
 });
 return await response.json();
}

// Delete overlay
async function deleteOverlay(id) {
 const response = await fetch(`${API_BASE}/overlays/${id}`, {
 method: 'DELETE'
 });
 return await response.json();
}
```

### Python/Requests

```python
import requests
import json

API_BASE = 'http://localhost:5000/api'

# Create overlay
def create_text_overlay(text, x, y):
 data = {
 'type': 'text',
 'text': text,
 'x': x,
 'y': y,
 'width': 200,
 'height': 50,
 'color': '#000000',
 'fontSize': 16,
 'zIndex': 1,
 'opacity': 1.0
 }
 response = requests.post(f'{API_BASE}/overlays', json=data)
 return response.json()

# Get all overlays
def get_all_overlays():
 response = requests.get(f'{API_BASE}/overlays')
 return response.json()

# Update overlay
def update_overlay(overlay_id, updates):
 response = requests.put(f'{API_BASE}/overlays/{overlay_id}', json=updates)
 return response.json()

# Delete overlay
def delete_overlay(overlay_id):
 response = requests.delete(f'{API_BASE}/overlays/{overlay_id}')
 return response.json()
```

### cURL Commands

```bash
# Test API health
curl http://localhost:5000/api/health

# Create overlay
curl -X POST http://localhost:5000/api/overlays \
 -H "Content-Type: application/json" \
 -d '{
 "type": "text",
 "text": "Test",
 "x": 10,
 "y": 10,
 "width": 100,
 "height": 50,
 "color": "#FF0000",
 "fontSize": 20,
 "zIndex": 1,
 "opacity": 1.0
 }'

# Get all overlays
curl http://localhost:5000/api/overlays

# Get specific overlay
curl http://localhost:5000/api/overlays/OVERLAY_ID

# Update overlay
curl -X PUT http://localhost:5000/api/overlays/OVERLAY_ID \
 -H "Content-Type: application/json" \
 -d '{"x": 50, "y": 50}'

# Delete overlay
curl -X DELETE http://localhost:5000/api/overlays/OVERLAY_ID

# Delete all overlays
curl -X DELETE http://localhost:5000/api/overlays
```

---

## Error Handling

### Common Error Scenarios

**Scenario 1: Invalid JSON**
```bash
curl -X POST http://localhost:5000/api/overlays \
 -H "Content-Type: application/json" \
 -d 'invalid json'

# Response (400)
{
 "error": "400 Bad Request: Failed to decode JSON object"
}
```

**Scenario 2: Missing Required Field**
```bash
curl -X POST http://localhost:5000/api/overlays \
 -H "Content-Type: application/json" \
 -d '{"type": "text", "x": 10}'

# Response (400)
{
 "error": "Missing required fields"
}
```

**Scenario 3: Invalid Overlay ID**
```bash
curl http://localhost:5000/api/overlays/invalid-id

# Response (500)
{
 "error": "..."
}
```

**Scenario 4: Overlay Not Found**
```bash
curl http://localhost:5000/api/overlays/65a1234567890abcdef12345

# Response (404)
{
 "error": "Overlay not found"
}
```

---

## Rate Limiting

Currently, the API does not implement rate limiting. Future versions may include:
- Request rate limits (e.g., 100 requests per minute per IP)
- Burst limits
- User-based quotas

---

## CORS

The API enables CORS for all origins. In production, restrict this to your frontend domain:

```python
CORS(app, resources={
 r"/api/*": {"origins": "https://yourdomain.com"}
})
```

---

## Pagination

Currently, all endpoints return all available data. Large datasets can implement pagination:

```
GET /overlays?page=1&limit=10
```

---

## Webhooks

Future enhancement: Send notifications to external services on overlay changes.

---

## Versioning

Current API Version: **v1**

Future versions (v2, v3, etc.) will maintain backward compatibility or provide migration guides.

---

## Testing the API

### Using Postman

1. Import this collection JSON:
```json
{
 "info": {
 "name": "RTSP Overlay API",
 "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
 },
 "item": [
 {
 "name": "Health Check",
 "request": {
 "method": "GET",
 "url": "http://localhost:5000/api/health"
 }
 },
 {
 "name": "Create Overlay",
 "request": {
 "method": "POST",
 "url": "http://localhost:5000/api/overlays",
 "body": {
 "mode": "raw",
 "raw": "{\"type\": \"text\", \"text\": \"Test\", \"x\": 10, \"y\": 10, \"width\": 100, \"height\": 50}"
 }
 }
 }
 ]
}
```

### Using Python Scripts

```python
#!/usr/bin/env python3
import requests
import time

BASE_URL = 'http://localhost:5000/api'

def test_api():
 # Test health
 print("Testing health endpoint...")
 r = requests.get(f'{BASE_URL}/health')
 print(f"Health: {r.status_code} - {r.json()}")
 
 # Create overlay
 print("\nCreating overlay...")
 overlay_data = {
 'type': 'text',
 'text': 'Test Overlay',
 'x': 50,
 'y': 50,
 'width': 200,
 'height': 60,
 'color': '#FF0000',
 'fontSize': 20
 }
 r = requests.post(f'{BASE_URL}/overlays', json=overlay_data)
 print(f"Create: {r.status_code}")
 overlay = r.json()
 print(f"Created overlay ID: {overlay.get('_id')}")
 
 if overlay.get('_id'):
 overlay_id = overlay['_id']
 
 # Get all
 print("\nFetching all overlays...")
 r = requests.get(f'{BASE_URL}/overlays')
 print(f"Get all: {r.status_code} - Found {len(r.json())} overlays")
 
 # Update
 print("\nUpdating overlay...")
 r = requests.put(f'{BASE_URL}/overlays/{overlay_id}', 
 json={'x': 100, 'y': 100})
 print(f"Update: {r.status_code}")
 
 # Delete
 print("\nDeleting overlay...")
 r = requests.delete(f'{BASE_URL}/overlays/{overlay_id}')
 print(f"Delete: {r.status_code} - {r.json()}")

if __name__ == '__main__':
 test_api()
```

---

**For questions or issues, refer to the main README.md**
