const tempInput = document.getElementById("tempInput");
const unitSelect = document.getElementById("unitSelect");
const convertBtn = document.getElementById("convertBtn");
const resetBtn = document.getElementById("resetBtn");
const resultText = document.getElementById("resultText");

convertBtn.addEventListener("click", () => {
    const val = parseFloat(tempInput.value);

    if (isNaN(val)) {
        resultText.textContent = "Enter a valid number!";
        return;
    }

    if (unitSelect.value === "cToF") {
        const converted = (val * 9/5) + 32;
        resultText.textContent = `${converted.toFixed(2)} °F`;
    } else {
        const converted = (val - 32) * 5/9;
        resultText.textContent = `${converted.toFixed(2)} °C`;
    }
});

resetBtn.addEventListener("click", () => {
    tempInput.value = "";
    unitSelect.value = "cToF";
    resultText.textContent = "--°";
});
