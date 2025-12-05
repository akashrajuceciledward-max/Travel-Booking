// Contact Form Handler
const contactForm = document.getElementById("contactForm");
const contactName = document.getElementById("contactName");
const contactEmail = document.getElementById("contactEmail");
const contactPhone = document.getElementById("contactPhone");
const contactSubject = document.getElementById("contactSubject");
const contactMessageInput = document.getElementById("contactMessage");
const successMsg = document.getElementById("contactSuccess");
const errorMsg = document.getElementById("contactError");

// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

menuBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("hidden");
});

// Form Submit Handler
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Reset messages
  if (successMsg) successMsg.classList.add("hidden");
  if (errorMsg) errorMsg.classList.add("hidden");

  // Validation
  if (!contactName.value.trim() || !contactEmail.value.trim() || !contactSubject.value.trim() || !contactMessageInput.value.trim()) {
    if (errorMsg) {
      errorMsg.classList.remove("hidden");
    }
    return;
  }

  // Create contact data object
  const contactData = {
    name: contactName.value,
    email: contactEmail.value,
    phone: contactPhone.value,
    subject: contactSubject.value,
    message: contactMessageInput.value,
    timestamp: new Date().toISOString()
  };

  // Save to localStorage (in a real app, this would be sent to a server)
  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  contacts.push(contactData);
  localStorage.setItem("contacts", JSON.stringify(contacts));

  // Show success message
  if (successMsg) {
    successMsg.textContent = "Thank you! Your message has been sent successfully.";
    successMsg.classList.remove("hidden");
  }

  // Reset form
  contactForm.reset();

  // Hide success message after 3 seconds
  setTimeout(() => {
    if (successMsg) {
      successMsg.classList.add("hidden");
    }
  }, 3000);
});

// Directions UI
const getDirectionsBtn = document.getElementById("getDirections");
const useMyLocationBtn = document.getElementById("useMyLocation");
const dirOriginInput = document.getElementById("dirOrigin");
const dirError = document.getElementById("dirError");
const DESTINATION_ADDRESS = "123 Travel Street, New York, NY 10001";

if (getDirectionsBtn) {
  getDirectionsBtn.addEventListener("click", () => {
    const origin = dirOriginInput.value.trim();
    if (!origin) {
      if (dirError) {
        dirError.textContent = "Please enter a starting address or use 'Use my location'.";
        dirError.classList.remove("hidden");
        setTimeout(() => dirError.classList.add("hidden"), 3000);
      }
      return;
    }

    const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(DESTINATION_ADDRESS)}`;
    window.open(url, "_blank");
  });
}

if (useMyLocationBtn) {
  useMyLocationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      if (dirError) {
        dirError.textContent = "Geolocation is not supported by your browser.";
        dirError.classList.remove("hidden");
        setTimeout(() => dirError.classList.add("hidden"), 3000);
      }
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = `${pos.coords.latitude},${pos.coords.longitude}`;
        const url = `https://www.google.com/maps/dir/?api=1&origin=${coords}&destination=${encodeURIComponent(DESTINATION_ADDRESS)}`;
        window.open(url, "_blank");
      },
      (err) => {
        if (dirError) {
          dirError.textContent = "Unable to retrieve your location. Please allow location access or enter an address.";
          dirError.classList.remove("hidden");
          setTimeout(() => dirError.classList.add("hidden"), 3000);
        }
      }
    );
  });
}
