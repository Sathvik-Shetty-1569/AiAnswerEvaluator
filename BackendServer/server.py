from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import base64
import io
from PIL import Image
import numpy as np
import cv2
from ultralytics import YOLO
import torch

app = Flask(__name__)
CORS(app)  # Enable CORS

# Disable Flask's reloader for stability with YOLO
use_reloader = False

# Load model once at startup
model = YOLO("./BackendServer/best.pt")
model.to("cuda" if torch.cuda.is_available() else "cpu")
print(f"Model loaded on {model.device} device")

def process_image(image_data):
    try:
        # Extract base64 data (handle different formats)
        if isinstance(image_data, dict):
            # If receiving JSON object with separate fields
            image_data = image_data.get('base64', '')

        if ',' in image_data:
            header, data = image_data.split(',', 1)
        else:
            data = image_data
        
        if len(data) % 4 != 0:
            # Pad with '=' if needed
            padding = 4 - len(data) % 4
            data += '=' * padding
        try:
            image_bytes = base64.b64decode(data)
            image = Image.open(io.BytesIO(image_bytes))
        except Exception as e:
            raise ValueError(f"Invalid image data: {str(e)}")
        
        # Convert to OpenCV format
        image_np = np.array(image)[..., :3]  # Remove alpha channel if exists
        image_cv = cv2.cvtColor(image_np, cv2.COLOR_RGB2BGR)
        
        # Run inference
        results = model(image_cv, conf=0.25, iou=0.45)
        
        # Process results
        detections = []
        for result in results:
            for box in result.boxes:
                detections.append({
                    "label": model.names[int(box.cls.item())],
                    "confidence": float(box.conf.item()),
                    "bbox": box.xyxy[0].tolist()  # [x1, y1, x2, y2]
                })
        
        return {
            "original_height": image_np.shape[0],
            "original_width": image_np.shape[1],
            "detections": detections
        }
        
    except Exception as e:
        print(f"Error processing image: {str(e)}")
        raise

@app.route('/upload', methods=['POST'])
def upload():
    if not request.json or 'images' not in request.json:
        return jsonify({"error": "No images provided"}), 400
    
    try:
        results = []
        for image_data in request.json['images']:
            result = process_image(image_data)
            results.append({
                "detections": result["detections"],
                "image_size": {
                    "width": result["original_width"],
                    "height": result["original_height"]
                }
            })
        
        return jsonify({"results": results})
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=True,
        use_reloader=use_reloader  # Disable reloader for stability
    )