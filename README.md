# 🧠 AI Answer Evaluator

AI Answer Evaluator is an intelligent system designed to automatically evaluate handwritten or scanned student answers by detecting questions and answers using object detection and extracting relevant text using OCR. It then compares student answers with model answers and generates a score.

---

## 🚀 Features

- ✅ Object Detection (Questions, Answers, Pair regions)
- 🔍 OCR-based Text Extraction (Google Vision / EasyOCR)
- 🤖 AI Matching with Model Answers
- 📊 Auto-grading and Scoring
- 🖼️ Image Input and Cropping of Regions
- 🔄 Supports multiple questions per image
- 📁 Save and load previous evaluation results

---

## 🛠️ Tech Stack

| Component        | Technology                      |
|------------------|----------------------------------|
| Frontend         | React Native                    |
| Backend          | Flask                           |
| Object Detection | YOLOv5 / TFLite                 |
| OCR              | Google Vision / EasyOCR         |
| Storage          | Firebase (Firestore & Storage)  |

