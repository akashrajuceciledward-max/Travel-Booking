import { destinations } from "./data.js";

const container = document.getElementById("confirmContainer") as HTMLElement;

// Retrieve booking
const booking = localStorage.getItem("booking");

if (!booking) {
  container.innerHTML = `
    <p class="text-xl text-red-500">No booking found.</p>
    <a href="destinations.html" class="text-blue-600 underline mt-4 block">
      Explore Destinations
    </a>`;
} else {
  const data = JSON.parse(booking);

  // Find package info
  const pack = destinations.find(d => d.id === data.packageId);

  container.innerHTML = `
    <h2 class="text-3xl font-bold text-green-600">🎉 Booking Confirmed!</h2>
    <p class="mt-2 text-gray-600 text-lg">Thank you for choosing TravelHub.</p>

    <div class="mt-6 text-left space-y-3 bg-gray-50 p-5 rounded-lg">
      <p><strong>Package:</strong> ${pack?.name} (${pack?.country})</p>
      <p><strong>Travel Date:</strong> ${data.date}</p>
      <p><strong>Travelers:</strong> ${data.travelers}</p>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Notes:</strong> ${data.notes || "—"}</p>
    </div>

    <button
      onclick="window.location.href='index.html'"
      class="mt-6 bg-blue-600 text-white px-6 py-3 rounded text-lg hover:bg-blue-700">
      Back to Home
    </button>

    <button
      onclick="window.location.href='destinations.html'"
      class="mt-4 bg-gray-300 text-gray-800 px-6 py-3 rounded text-lg hover:bg-gray-400">
      Explore More Destinations
    </button>
  `;
}
