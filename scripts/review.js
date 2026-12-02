const params = new URLSearchParams(window.location.search);

function showValue(elementId, value, fallback) {
    document.querySelector(`#${elementId}`).textContent = value || fallback;
}

// Product IDs map to the product names shown in the form dropdown.
const productNames = {
    "trailblazer-bike": "Trailblazer All-Terrain Bike",
    "summit-tent": "Summit 2-Person Tent",
    "explorer-backpack": "Explorer Hiking Backpack",
    "adventure-sleeping-bag": "Adventure Sleeping Bag",
    "hydroflow-bottle": "HydroFlow Water Bottle",
    "pathfinder-lantern": "Pathfinder Camping Lantern"
};

const productId = params.get("productName");
showValue("confirmedProduct", productNames[productId] || "", "Not provided");

const rating = params.get("rating");
showValue("confirmedRating", rating ? `${rating} out of 5 stars` : "", "Not provided");
showValue("confirmedDate", params.get("installationDate"), "Not provided");

const features = params.getAll("features");
showValue("confirmedFeatures", features.length ? features.join(", ") : "", "None selected");
showValue("confirmedReview", params.get("writtenReview"), "No written review");
showValue("confirmedName", params.get("userName"), "Not provided");

// Count an actual form submission once. Refreshing review.html does not add another count.
const isNewSubmission = sessionStorage.getItem("pendingProductReview") === "true";
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

if (isNewSubmission) {
    reviewCount += 1;
    localStorage.setItem("reviewCount", String(reviewCount));
    sessionStorage.removeItem("pendingProductReview");
}

document.querySelector("#reviewCount").textContent = reviewCount;
document.querySelector("#currentYear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;
