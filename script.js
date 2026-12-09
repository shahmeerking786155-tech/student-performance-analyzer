
const result = document.getElementById("result");
const error = document.getElementById("error");

let model = null;

// Load model.json
async function loadModel() {
    try {
        const response = await fetch("./model.json");

        if (!response.ok) {
            throw new Error("model.json file not found!");
        }

        model = await response.json();

        console.log("Model loaded successfully!");

    } catch (err) {
        error.textContent = err.message;
        console.error(err);
    }
}

// Predict Math Score
document.getElementById("predict").addEventListener("click", function () {

    error.textContent = "";
    result.textContent = "";

    if (model === null) {
        error.textContent = "Model is not loaded!";
        return;
    }

    const reading = document.getElementById("reading").value;
    const writing = document.getElementById("writing").value;

    if (reading === "" || writing === "") {
        error.textContent = "Please enter both scores!";
        return;
    }

    const r = Number(reading);
    const w = Number(writing);

    if (
        !Number.isFinite(r) ||
        !Number.isFinite(w) ||
        r < 0 || r > 100 ||
        w < 0 || w > 100
    ) {
        error.textContent = "Enter scores between 0 and 100!";
        return;
    }

    const prediction =
        model.intercept +
        r * model.coefficients[0] +
        w * model.coefficients[1];

    const finalScore = Math.max(0, Math.min(100, prediction));

    result.textContent =
        "Predicted Math Score: " + finalScore.toFixed(2) + " / 100";

    console.log("Prediction:", finalScore);
});

// Start loading
loadModel();
