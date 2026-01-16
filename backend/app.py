from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from pymongo import MongoClient
from bson.objectid import ObjectId
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# ==================== CONFIG ====================

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
DB_NAME = os.getenv("DB_NAME", "overlay_app")

HLS_FOLDER = os.path.join(os.getcwd(), "hls")

# ==================== MONGODB ====================

try:
    client = MongoClient(MONGO_URI)
    db = client[DB_NAME]
    overlays_collection = db["overlays"]
    print("✓ Connected to MongoDB")
except Exception as e:
    print(f"✗ MongoDB connection failed: {e}")
    overlays_collection = None

# ==================== HELPERS ====================

def overlay_to_dict(overlay):
    overlay["_id"] = str(overlay["_id"])
    return overlay

# ==================== OVERLAY CRUD ====================

@app.route("/api/overlays", methods=["POST"])
def create_overlay():
    data = request.get_json()

    required = ["type", "x", "y", "width", "height"]
    if not all(field in data for field in required):
        return jsonify({"error": "Missing required fields"}), 400

    if data["type"] not in ["text", "image"]:
        return jsonify({"error": "Invalid overlay type"}), 400

    overlay = {
        "type": data["type"],
        "x": data["x"],
        "y": data["y"],
        "width": data["width"],
        "height": data["height"],
        "text": data.get("text", ""),
        "imageUrl": data.get("imageUrl", ""),
        "color": data.get("color", "#000000"),
        "fontSize": data.get("fontSize", 16),
        "opacity": data.get("opacity", 1),
        "zIndex": data.get("zIndex", 1)
    }

    result = overlays_collection.insert_one(overlay)
    overlay["_id"] = str(result.inserted_id)

    return jsonify(overlay), 201


@app.route("/api/overlays", methods=["GET"])
def get_overlays():
    overlays = list(overlays_collection.find())
    return jsonify([overlay_to_dict(o) for o in overlays]), 200


@app.route("/api/overlays/<overlay_id>", methods=["GET"])
def get_overlay(overlay_id):
    overlay = overlays_collection.find_one({"_id": ObjectId(overlay_id)})
    if not overlay:
        return jsonify({"error": "Overlay not found"}), 404
    return jsonify(overlay_to_dict(overlay)), 200


@app.route("/api/overlays/<overlay_id>", methods=["PUT"])
def update_overlay(overlay_id):
    data = request.get_json()

    allowed_fields = [
        "type", "x", "y", "width", "height",
        "text", "imageUrl", "color",
        "fontSize", "opacity", "zIndex"
    ]

    updates = {k: v for k, v in data.items() if k in allowed_fields}

    if not updates:
        return jsonify({"error": "No valid fields to update"}), 400

    result = overlays_collection.update_one(
        {"_id": ObjectId(overlay_id)},
        {"$set": updates}
    )

    if result.matched_count == 0:
        return jsonify({"error": "Overlay not found"}), 404

    overlay = overlays_collection.find_one({"_id": ObjectId(overlay_id)})
    return jsonify(overlay_to_dict(overlay)), 200


@app.route("/api/overlays/<overlay_id>", methods=["DELETE"])
def delete_overlay(overlay_id):
    result = overlays_collection.delete_one({"_id": ObjectId(overlay_id)})
    if result.deleted_count == 0:
        return jsonify({"error": "Overlay not found"}), 404
    return jsonify({"message": "Overlay deleted"}), 200


@app.route("/api/overlays", methods=["DELETE"])
def delete_all_overlays():
    result = overlays_collection.delete_many({})
    return jsonify({"message": f"Deleted {result.deleted_count} overlays"}), 200


# ==================== STREAM CONVERSION ====================

@app.route("/api/stream/convert", methods=["POST", "OPTIONS"])
def convert_stream():
    """Accept RTSP URL and return it for streaming"""
    if request.method == "OPTIONS":
        return "", 200
    
    try:
        data = request.get_json()
        rtsp_url = data.get("rtsp_url")
        stream_id = data.get("stream_id", "default")
        
        if not rtsp_url:
            return jsonify({"error": "rtsp_url is required"}), 400
        
        # Return the RTSP URL for the frontend to attempt playing
        return jsonify({
            "status": "streaming",
            "stream_url": rtsp_url,
            "stream_id": stream_id
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ==================== HLS STREAM SERVING ====================

@app.route("/hls/<path:filename>")
def serve_hls(filename):
    return send_from_directory(HLS_FOLDER, filename)

# ==================== HEALTH ====================

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "Backend running"}), 200

# ==================== START ====================

if __name__ == "__main__":
    os.makedirs(HLS_FOLDER, exist_ok=True)
    app.run(debug=True, host="0.0.0.0", port=3001)
