
// Sample weather values for the assignment.
const temperature = 10;
const windSpeed = 5;

// Calculate the wind chill factor.
function calculateWindChill(temp, speed) {

    return (
        13.12 +
        (0.6215 * temp) -
        (11.37 * Math.pow(speed, 0.16)) +
        (0.3965 * temp * Math.pow(speed, 0.16))
    ).toFixed(1);

}

// Display wind chill only when the conditions are met.
const windChillOutput = document.querySelector("#wind-chill");

if (temperature <= 10 && windSpeed > 4.8) {

    windChillOutput.textContent =
        `${calculateWindChill(temperature, windSpeed)} °C`;

} else {

    windChillOutput.textContent = "N/A";

}

// Display the current copyright year.
document.querySelector("#current-year").textContent =
    new Date().getFullYear();

// Display the last modified date.
document.querySelector("#last-modified").textContent =
    document.lastModified;
