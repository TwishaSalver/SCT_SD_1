function convertTemp() {
    let temp = parseFloat(document.getElementById("tempInput").value);
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;
    let result = document.getElementById("result");

    if (isNaN(temp)) {
        result.innerText = "⚠ Please enter a valid number";
        return;
    }

    let converted;

    // Convert to Celsius first
    if (from === "F") {
        temp = (temp - 32) * 5 / 9;
    } else if (from === "K") {
        temp = temp - 273.15;
    }

    // Convert from Celsius to target
    if (to === "F") {
        converted = (temp * 9 / 5) + 32;
    } else if (to === "K") {
        converted = temp + 273.15;
    } else {
        converted = temp;
    }

    result.innerText = `Result: ${converted.toFixed(2)} °${to}`;
}