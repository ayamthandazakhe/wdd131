// Sample product data. Replace with the exact Product Array from your course instructions.
const products = [
    { id: "trailblazer-bike", name: "Trailblazer All-Terrain Bike" },
    { id: "summit-tent", name: "Summit 2-Person Tent" },
    { id: "explorer-backpack", name: "Explorer Hiking Backpack" },
    { id: "adventure-sleeping-bag", name: "Adventure Sleeping Bag" },
    { id: "hydroflow-bottle", name: "HydroFlow Water Bottle" },
    { id: "pathfinder-lantern", name: "Pathfinder Camping Lantern" }
];

const productSelect = document.querySelector("#productName");

products.forEach((product) => {
    const option = document.createElement("option");
    option.textContent = product.name;
    option.value = product.id;
    productSelect.appendChild(option);
});

// This flag is set only when a valid form is submitted.
const reviewForm = document.querySelector("#reviewForm");
reviewForm.addEventListener("submit", () => {
    sessionStorage.setItem("pendingProductReview", "true");
});

document.querySelector("#currentYear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;
