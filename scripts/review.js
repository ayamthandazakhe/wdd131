// Read the submitted form values from the URL.
const params = new URLSearchParams(window.location.search);

function showValue(elementId, value, fallback) {
    const element = document.querySelector(`#${elementId}`);
    element.textContent = value || fallback;
}

showValue("confirmedProduct", params.get("productName"), "Not provided");

const rating = params.get("rating");
showValue("confirmedRating", rating ? `${rating} out of 5 stars` : "", "Not provided");

showValue("confirmedDate", params.get("installationDate"), "Not provided");

const features = params.getAll("features");
showValue("confirmedFeatures", features.length ? features.join(", ") : "", "None selected");

showValue("confirmedReview", params.get("writtenReview"), "No written review");
showValue("confirmedName", params.get("userName"), "Not provided");

// Count each visit to the confirmation page using localStorage.
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;
reviewCount += 1;
localStorage.setItem("reviewCount", reviewCount);

document.querySelector("#reviewCount").textContent = reviewCount;

// Common footer information
document.querySelector("#currentYear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;
