// W04 Picture Album Enhancement.
// Temple data: templeName, location, dedicated, area (square feet), and imageUrl.
const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
  // Three additional temple objects (the assignment requires at least three).
  {
    templeName: "Johannesburg South Africa",
    location: "Johannesburg, South Africa",
    dedicated: "1985, August, 24",
    area: 19184,
    imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/johannesburg-south-africa-temple/johannesburg-south-africa-temple-22475-main.jpg"
  },
  {
    templeName: "Accra Ghana",
    location: "Accra, Ghana",
    dedicated: "2004, January, 11",
    area: 17500,
    imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-13760-main.jpg"
  },
  {
    templeName: "Rome Italy",
    location: "Rome, Italy",
    dedicated: "2019, March, 10",
    area: 41000,
    imageUrl: "https://churchofjesuschristtemples.org/assets/img/temples/rome-italy-temple/rome-italy-temple-2642-main.jpg"
  }
];

const gallery = document.querySelector("#temple-gallery");
const galleryTitle = document.querySelector("#gallery-title");
const filterLinks = document.querySelectorAll("[data-filter]");
const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

// Convert the assignment's "YYYY, Month, DD" value into a readable date.
function formatDedicatedDate(dateString) {
  const parts = dateString.split(",").map(part => part.trim());
  const date = new Date(`${parts[1]} ${parts[2]}, ${parts[0]}`);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

// Build each card with DOM methods rather than inserting untrusted HTML.
function createTempleCard(temple) {
  const card = document.createElement("article");
  card.className = "temple-card";

  const name = document.createElement("h3");
  name.textContent = temple.templeName;

  const location = document.createElement("p");
  location.innerHTML = "<span>Location:</span> ";
  location.append(document.createTextNode(temple.location));

  const dedicated = document.createElement("p");
  dedicated.innerHTML = "<span>Dedicated:</span> ";
  dedicated.append(document.createTextNode(formatDedicatedDate(temple.dedicated)));

  const area = document.createElement("p");
  area.innerHTML = "<span>Size:</span> ";
  area.append(document.createTextNode(`${temple.area.toLocaleString()} sq ft`));

  const image = document.createElement("img");
  image.src = temple.imageUrl;
  image.alt = `${temple.templeName} temple`;
  image.loading = "lazy";
  image.width = 400;
  image.height = 250;

  card.append(name, location, dedicated, area, image);
  return card;
}

function displayTemples(templeList, heading) {
  gallery.innerHTML = "";
  galleryTitle.textContent = heading;

  if (templeList.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "No temples match this filter.";
    gallery.append(message);
    return;
  }

  templeList.forEach(temple => gallery.append(createTempleCard(temple)));
}

function filterTemples(filter) {
  let filteredTemples = temples;

  switch (filter) {
    case "Old":
      filteredTemples = temples.filter(temple =>
        Number(temple.dedicated.split(",")[0]) < 1900
      );
      break;
    case "New":
      filteredTemples = temples.filter(temple =>
        Number(temple.dedicated.split(",")[0]) > 2000
      );
      break;
    case "Large":
      filteredTemples = temples.filter(temple => temple.area > 90000);
      break;
    case "Small":
      filteredTemples = temples.filter(temple => temple.area < 10000);
      break;
    case "Home":
    default:
      filteredTemples = temples;
  }

  filterLinks.forEach(link => {
    const isActive = link.dataset.filter === filter;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  displayTemples(filteredTemples, filter);
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
  menuButton.classList.remove("open");
}

filterLinks.forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    filterTemples(link.dataset.filter);
  });
});

// Mobile navigation button.
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
});

// Dynamic footer information.
document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent =
  `Last Modified: ${document.lastModified}`;

// Show all temples when the page first loads.
displayTemples(temples, "Home");
