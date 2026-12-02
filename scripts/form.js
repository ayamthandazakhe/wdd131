// Product data used to build the product dropdown.
// Replace these example products with the exact product array
// supplied in your course instructions if it is different.
const products = [
    { name: "Trailblazer All-Terrain Bike" },
    { name: "Summit 2-Person Tent" },
    { name: "Explorer Hiking Backpack" },
    { name: "Adventure Sleeping Bag" },
    { name: "HydroFlow Water Bottle" },
    { name: "Pathfinder Camping Lantern" }
];

const productSelect = document.querySelector("#productName");

products.forEach((product) => {
    const option = document.createElement("option");
    option.textContent = product.name;
    option.value = product.name;
    productSelect.appendChild(option);
});

// Common footer information
document.querySelector("#currentYear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;
