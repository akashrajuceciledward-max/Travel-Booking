import { destinations } from "./data.js";

const container = document.getElementById("detailsContainer");

// Read ?id= from URL
const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

const item = destinations.find(d => d.id === id);

if (!item) {
  container.innerHTML = `
    <div class="text-center mt-10">
      <p class="text-2xl text-red-500 font-semibold">Package not found ❌</p>
      <a href="destinations.html" class="text-blue-600 underline mt-4 block">
        Go Back
      </a>
    </div>`;
} else {
  container.innerHTML = `
    <div class="bg-white shadow-lg rounded-xl p-6">

      <!-- IMAGE -->
      <img src="${item.image}" class="rounded-xl w-full h-72 object-cover mb-6">

      <h2 class="text-4xl font-bold mb-2">${item.name}</h2>
      <p class="text-gray-500 text-xl">${item.country}</p>

      <!-- DETAILS -->
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="bg-blue-100 p-4 rounded">
          <p class="font-semibold">Price</p>
          <p>₹${item.price}</p>
        </div>

        <div class="bg-yellow-100 p-4 rounded">
          <p class="font-semibold">Duration</p>
          <p>${item.duration} Days</p>
        </div>

        <div class="bg-green-100 p-4 rounded">
          <p class="font-semibold">Rating</p>
          <p>⭐ ${item.rating}</p>
        </div>
      </div>

      <div class="mt-8 leading-7">
        <h3 class="text-2xl font-semibold mb-2">Itinerary</h3>
        <p>
          Enjoy a premium travel experience in ${item.country}. This package includes
          guided tours, hotel stay, and activities. Perfect for couples, friends, and family.
        </p>
      </div>

      <button
        onclick="window.location.href='booking.html?id=${item.id}'"
        class="mt-6 bg-blue-600 text-white px-6 py-3 rounded text-lg hover:bg-blue-700">
        Book Now
      </button>
    </div>
  `;
}
