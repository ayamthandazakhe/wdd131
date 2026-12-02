
// Product data used to populate the Product Name select field.
// Replace these examples with your instructor's exact product array.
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

// Display the current year and last modification date.
document.querySelector("#currentYear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    document.lastModified;
