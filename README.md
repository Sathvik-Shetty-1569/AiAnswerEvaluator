# 🧠 AI Answer Evaluator

AI Answer Evaluator is a semi-automated system for evaluating handwritten or scanned student answer sheets. It uses object detection to identify questions, answers, and pair regions, and applies OCR to extract text. The system allows users to assign marks to model answer pairs manually, and then automatically evaluates student answers by matching them against the reference model.


---

## 🚀 Features

- ✅ Object Detection (`Question`, `Answer`, `Pair`) using YOLOv8
- 🔍 OCR-based Text Extraction (Google Vision API)
- 🧠 Intelligent Question-Answer Pair Detection
- 🖼️ Cropping and Preview of Detected Regions
- ✍️ Manual Marks Input for Model Answer Sheet
- 🤖 Auto-Evaluation of Student Sheets Based on Model Marks
- 🔄 Supports Multiple Questions Per Image
- 📁 Save and Load Evaluation Results

---

## 🛠️ Tech Stack

| Component        | Technology                      |
|------------------|----------------------------------|
| Frontend         | React Native                    |
| Backend          | Flask                           |
| Object Detection | YOLOv8n (Ultralytics)           |
| OCR              | Google Vision                   |
| Storage          | Firebase (Firestore & Storage)  |

## 📊 Dataset

- Annotated and exported via **[Roboflow](https://roboflow.com/)**
- Dataset contains 3 classes: `Question`, `Answer`, `Pair`
- Format: Pascal VOC XML
- 📂 [View and Download Dataset on Roboflow](https://app.roboflow.com/student-kaeco/question-answer-pair)

## 📸 Screenshots

| Reference Model Setup | Detected Regions | Cropped Q-A Pair |
|------------------------|------------------|------------------|
| ![](screenshots/1.jpg) | ![](screenshots/2.jpg) | ![](screenshots/3.jpg) |

| Marks Input | Student Answer Detection | Evaluation Results |
|-------------|---------------------------|--------------------|
| ![](screenshots/4.jpg) | ![](screenshots/5.jpg) | ![](screenshots/6.jpg) |
