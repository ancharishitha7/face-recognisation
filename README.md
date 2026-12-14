# Face Detection and Expression Analysis

A browser-based computer vision demo built with **face-api.js**. It analyses a sample image, detects multiple faces, estimates facial landmarks, and displays predicted facial expressions on a canvas overlay.

> **Current scope:** the checked-in application processes a static sample image. It does not currently implement webcam streaming, video processing, identity recognition, or face matching.

## Features

- Detect multiple faces in the sample image using Tiny Face Detector.
- Estimate 68 facial landmarks for detected faces.
- Predict facial expression categories using the pre-trained expression model.
- Draw face boxes, landmarks, and expression labels over the image.
- Run the analysis in the browser without a custom backend.

## Tech stack

- HTML5
- JavaScript
- face-api.js
- Pre-trained face detection, landmark, and expression models

## How it works

1. The page loads `face-api.min.js` and the application script.
2. The script loads the Tiny Face Detector, 68-point landmark, and expression models from the local `models/` directory.
3. Once the sample image is available, face-api.js detects faces and estimates landmarks and expressions.
4. The results are resized to match the displayed image and rendered on a canvas overlay.

## Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/ancharishitha7/face-recognisation.git
   cd face-recognisation
   ```

2. Start a local static web server from the project directory. For example, with Python:

   ```bash
   python -m http.server 8000
   ```

3. Open `http://localhost:8000` in your browser.

A local server is recommended so the model files can be loaded correctly. The sample image is hosted externally, so it requires an internet connection.

## Project files

- `index.html` — page layout and sample image.
- `script.js` — model loading, detection, landmark/expression analysis, and canvas rendering.
- `face-api.min.js` — face-api.js browser library.
- `models/` — pre-trained model files required by the application.

## Limitations and responsible use

- Results depend on image quality, lighting, pose, and the pre-trained models.
- Expression predictions are model estimates, not reliable evidence of a person's actual emotional state.
- This demo does not identify people or verify identity.
- Use images only when you have the right to process them and respect the privacy of people shown.
- Check and retain the applicable license notices for face-api.js and all model assets when redistributing them.

## Future improvements

- Add image upload with clear validation and error handling.
- Add optional webcam or video input with explicit user permission.
- Improve responsive canvas sizing and accessibility.
- Add automated checks for model loading and detection failures.

## Author

**Rishitha Ancha**

- GitHub: https://github.com/ancharishitha7
- LinkedIn: https://www.linkedin.com/in/rishitha-ancha-083431315/
