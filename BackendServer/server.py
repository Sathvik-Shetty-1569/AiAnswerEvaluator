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
import random

app = Flask(__name__)
CORS(app)  # Enable CORS

# Disable Flask's reloader for stability with YOLO
use_reloader = False

# Load model once at startup
model = YOLO("./BackendServer/best.pt")
model.to("cuda" if torch.cuda.is_available() else "cpu")
print(f"Model loaded on {model.device} device")

# Custom label mapping (your own class names)
custom_label_map = {
    0: "Question",
    1: "Answer",
    2: "Pair"
}

def generate_label_colors(labels):
    random.seed(42)  # for consistent color assignment
    colors = {}
    for label in labels:
        colors[label] = tuple(random.randint(0, 255) for _ in range(3))
    return colors

label_colors = generate_label_colors(custom_label_map.values())

def process_image(image_data):
    try:
        # Extract base64 data
        data = image_data.split(',', 1)[-1] if ',' in image_data else image_data
        
        # Decode base64
        image_bytes = base64.b64decode(data)
        image = Image.open(io.BytesIO(image_bytes))

        # Convert to OpenCV format
        image_np = np.array(image)[..., :3]  # Remove alpha if needed
        image_cv = cv2.cvtColor(image_np, cv2.COLOR_RGB2BGR)

        # Run YOLO
        results = model(image_cv, conf=0.25, iou=0.45)

        detections = []
        for result in results:
            for box in result.boxes:
                class_id = int(box.cls.item())
                label = custom_label_map.get(class_id, str(class_id))  # fallback to ID if not found

                
                if label == "Pair":
                    continue

                display_label = custom_label_map.get(label, label)


                x1, y1, x2, y2 = map(int, box.xyxy[0])
                confidence = float(box.conf.item())
                box_color = label_colors[label]
                label_bg_color = tuple((c + 80) % 256 for c in box_color)  # Slightly different for label background

                # 🟩 Draw rectangle
                cv2.rectangle(image_cv, (x1, y1), (x2, y2), box_color, 2)

                # 🏷️ Draw label text
                text = f"{label} {confidence:.2f}"
                (tw, th), _ = cv2.getTextSize(text, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
                cv2.rectangle(image_cv, (x1, y1 - th - 4), (x1 + tw, y1), label_bg_color, -1)
                cv2.putText(image_cv, text, (x1, y1 - 2), cv2.FONT_HERSHEY_SIMPLEX,
                0.5, (255, 255, 255), 1)


                detections.append({
                    "label":label,
                    "confidence": confidence,
                    "bbox":  [x1, y1, x2, y2]
                })

        # Return original image again as base64
        _, buffer = cv2.imencode('.jpg', image_cv)
        encoded_image = base64.b64encode(buffer).decode('utf-8')

        return {
            "original_height": image_np.shape[0],
            "original_width": image_np.shape[1],
            "detections": detections,
            "base64_image": f"data:image/jpeg;base64,{encoded_image}"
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
                },
                    "base64_image": result["base64_image"]  # NEW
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