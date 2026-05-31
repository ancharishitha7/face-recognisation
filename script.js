const image = document.getElementById("inputImage");

Promise.all([
    faceapi.nets.tinyFaceDetector.loadFromUri("./models"),
    faceapi.nets.faceLandmark68Net.loadFromUri("./models"),
    faceapi.nets.faceExpressionNet.loadFromUri("./models")
]).then(start);

async function start() {

    // wait until image is fully loaded
    await image.complete;

    const canvas = faceapi.createCanvasFromMedia(image);
    document.querySelector(".container").append(canvas);

    // ⭐ IMPORTANT: use DISPLAY size (not natural size)
    const displaySize = {
        width: image.clientWidth,
        height: image.clientHeight
    };

    faceapi.matchDimensions(canvas, displaySize);

    const detections = await faceapi.detectAllFaces(
        image,
        new faceapi.TinyFaceDetectorOptions({
            inputSize: 512,
            scoreThreshold: 0.3
        })
    )
    .withFaceLandmarks()
    .withFaceExpressions();

    console.log("Faces detected:", detections.length);

    // resize correctly
    const resizedDetections = faceapi.resizeResults(detections, displaySize);

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    faceapi.draw.drawDetections(canvas, resizedDetections);
    faceapi.draw.drawFaceLandmarks(canvas, resizedDetections);
    faceapi.draw.drawFaceExpressions(canvas, resizedDetections);
}