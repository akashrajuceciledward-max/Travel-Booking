import { destinations } from "./data.js";

const grid = document.getElementById("destGrid");
const inputCountry = document.getElementById("searchCountry");
const inputPrice = document.getElementById("maxPrice");
const filterBtn = document.getElementById("filterBtn");

// Render destination cards
function render(data) {
  grid.innerHTML = "";
  data.forEach(item => {
    const card = document.createElement("div");
    card.className =
      "bg-white shadow-lg rounded-xl overflow-hidden hover:scale-105 duration-300";

    card.innerHTML = `
      <img src="${item.image}" class="w-full h-48 object-cover" />
      <div class="p-4">
        <h3 class="text-xl font-semibold">${item.name}</h3>
        <p class="text-gray-500">${item.country}</p>
        <p class="text-gray-600 mt-2">₹${item.price} • ${item.duration} Days</p>
        <p class="text-yellow-500 mt-1">⭐ ${item.rating}</p>
        <a href="details.html?id=${item.id}"
           class="block mt-3 bg-blue-600 text-white text-center py-2 rounded">
           View Details
        </a>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Initial load
render(destinations);

// Filter
filterBtn.addEventListener("click", () => {
  const country = inputCountry.value.toLowerCase();
  const price = Number(inputPrice.value);

  const filtered = destinations.filter(d => {
    const byCountry = country ? d.country.toLowerCase().includes(country) : true;
    const byPrice = price ? d.price <= price : true;
    return byCountry && byPrice;
  });

  render(filtered);
});
