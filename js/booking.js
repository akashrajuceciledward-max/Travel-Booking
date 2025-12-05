import { destinations } from "./data.js";

// UI Elements
const packageInfo = document.getElementById("packageInfo");
const packageSelect = document.getElementById("packageSelect");
const form = document.getElementById("bookingForm");
const errorMsg = document.getElementById("errorMsg");

const fullName = document.getElementById("fullName");
const phone = document.getElementById("phone");
const travelers = document.getElementById("travelers");
const date = document.getElementById("date");
const notes = document.getElementById("notes");

let selectedItem = null;

// Populate dropdown with packages
function populatePackageSelect() {
  destinations.forEach(pkg => {
    const option = document.createElement("option");
    option.value = pkg.id;
    option.textContent = `${pkg.name} - ${pkg.country} (₹${pkg.price})`;
    packageSelect.appendChild(option);
  });
}

// Display package info
function displayPackageInfo(packageId) {
  selectedItem = destinations.find(d => d.id === packageId);
  
  if (!selectedItem) {
    packageInfo.innerHTML = `
      <p class="text-center text-gray-500">Select a package to view details</p>`;
    return;
  }

  packageInfo.innerHTML = `
    <h3 class="text-2xl font-bold">${selectedItem.name}</h3>
    <p class="text-gray-600">${selectedItem.country}</p>
    <p class="mt-2 text-lg"><strong>Price:</strong> ₹${selectedItem.price}</p>
    <p class="mt-1"><strong>Duration:</strong> ${selectedItem.duration} Days</p>
    <p class="mt-1 text-yellow-600"><strong>Rating:</strong> ⭐ ${selectedItem.rating}</p>
  `;
}

// Initialize
populatePackageSelect();

// Read ID from URL if available
const params = new URLSearchParams(window.location.search);
const urlId = Number(params.get("id"));

if (urlId) {
  packageSelect.value = urlId;
  displayPackageInfo(urlId);
}

// Handle package selection
packageSelect.addEventListener("change", (e) => {
  const selectedId = Number(e.target.value);
  if (selectedId) {
    displayPackageInfo(selectedId);
  }
});

// Form Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  errorMsg.textContent = "";

  // Check if package is selected
  if (!selectedItem) {
    errorMsg.textContent = "Please select a package first";
    return;
  }

  // Validation
  if (fullName.value.trim().length < 3) {
    errorMsg.textContent = "Please enter a valid name";
    return;
  }
  if (!/^[0-9]{10}$/.test(phone.value)) {
    errorMsg.textContent = "Enter a valid 10-digit phone number";
    return;
  }
  if (Number(travelers.value) < 1) {
    errorMsg.textContent = "At least 1 traveler required";
    return;
  }
  if (!date.value) {
    errorMsg.textContent = "Please select your travel date";
    return;
  }

  // Booking object
  const bookingData = {
    packageId: selectedItem.id,
    name: fullName.value,
    phone: phone.value,
    travelers: Number(travelers.value),
    date: date.value,
    notes: notes.value
  };

  // Save locally
  localStorage.setItem("booking", JSON.stringify(bookingData));

  // Go to confirmation page
  window.location.href = "confirmation.html";
});
