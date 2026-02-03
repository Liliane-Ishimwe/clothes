let model;

const imageInput = document.getElementById("imageInput");
const img = document.getElementById("img");
const analyzeBtn = document.getElementById("analyzeBtn");
const output = document.getElementById("output");

// Load model
(async () => {
    model = await mobilenet.load();
    output.innerText = "AI ready.  click Analyze.";
})();

// Show image
imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        img.src = reader.result;

        // Wait for the image to fully load
        img.onload = () => {
            output.innerText = "Image loaded. Click Analyze.";
        };
    };
    reader.readAsDataURL(file);
});

// Analyze
analyzeBtn.addEventListener("click", async () => {

  

    if (!img.src) {
        alert("Choose image first");
        return;
    }

    // Make sure image is fully loaded
    if (!img.complete) {
        alert("Image is still loading, please wait a moment.");
        return;
    }

    //output.innerText = "Analyzing...";

    const predictions = await model.classify(img);

    // Show only the type
    output.innerHTML = "Type: <b>" + predictions[0].className + "</b>";
});
