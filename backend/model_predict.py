import sys
import os
import numpy as np
import cv2
import json
from tensorflow.keras.models import load_model
from datetime import datetime
import base64

# ======== Load Model ========
MODEL_PATH = os.path.join(os.path.dirname(__file__), "models/fight_detection_model.keras")

if not os.path.exists(MODEL_PATH):
    print(json.dumps({"error": f"Model not found at {MODEL_PATH}"}))
    sys.exit(1)

model = load_model(MODEL_PATH, compile=False)

# ======== Parameters ========
CLIP_LENGTH = 16
TARGET_SIZE = (128, 128)
FPS_SAMPLE = 30

def preprocess_clip(frames):
    clip = []
    for frame in frames:
        frame = cv2.resize(frame, TARGET_SIZE)
        frame = frame.astype("float32") / 255.0
        clip.append(frame)
    return np.array(clip)

# ======== Input Video ========
if len(sys.argv) < 2:
    print(json.dumps({"error": "No video path provided"}))
    sys.exit(1)

video_path = sys.argv[1]
if not os.path.exists(video_path):
    print(json.dumps({"error": f"Video not found: {video_path}"}))
    sys.exit(1)

# ======== Run Prediction ========
try:
    cap = cv2.VideoCapture(video_path)
    fps = cap.get(cv2.CAP_PROP_FPS) or FPS_SAMPLE
    frames = []
    clip_index = 0
    fight_segments = []
    fight_confidences = []
    fight_frame_base64 = None  # 🖼 proof frame

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frames.append(frame)

        if len(frames) == CLIP_LENGTH:
            clip = preprocess_clip(frames)
            clip_input = np.expand_dims(clip, axis=0)

            prediction = model.predict(clip_input, verbose=0)
            prob = float(prediction[0][0])

            is_fight = prob < 0.5
            confidence = (1 - prob) * 100 if is_fight else prob * 100

            if is_fight:
                start_time = (clip_index * CLIP_LENGTH) / fps
                end_time = ((clip_index + 1) * CLIP_LENGTH) / fps
                fight_segments.append({"start": round(start_time, 2), "end": round(end_time, 2)})
                fight_confidences.append(confidence)

                # 🖼 Save middle frame from this clip as proof (only once)
                if fight_frame_base64 is None:
                    middle_frame = frames[len(frames) // 2]
                    _, buffer = cv2.imencode(".jpg", middle_frame)
                    fight_frame_base64 = base64.b64encode(buffer).decode("utf-8")

            clip_index += 1
            frames = []

    cap.release()

    detection_time = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    if fight_segments:
        avg_conf = round(np.mean(fight_confidences), 2)
        result = {
            "result": "FIGHT DETECTED",
            "detection_time": detection_time,
            "segments": fight_segments,
            "confidence": avg_conf,
            "proof_frame": fight_frame_base64  # 🔥 base64 image
        }
    else:
        result = {
            "result": "NO FIGHT DETECTED",
            "detection_time": detection_time,
            "segments": [],
            "confidence": 100.0,
            "proof_frame": None
        }

    print(json.dumps(result))

except Exception as e:
    print(json.dumps({"error": str(e)}))
    sys.exit(1)
