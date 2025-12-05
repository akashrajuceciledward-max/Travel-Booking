// Homepage search form handler
const homeForm = document.getElementById('homeSearchForm');
const tripType = document.getElementById('tripType');
const fromInput = document.getElementById('fromInput');
const toInput = document.getElementById('toInput');
const departDate = document.getElementById('departDate');
const returnDate = document.getElementById('returnDate');

// Disable return date for one-way
function updateReturnField() {
  if (!tripType || !returnDate) return;
  if (tripType.value === 'one') {
    returnDate.disabled = true;
    returnDate.value = '';
    returnDate.classList.add('opacity-60');
  } else {
    returnDate.disabled = false;
    returnDate.classList.remove('opacity-60');
  }
}

if (tripType) {
  tripType.addEventListener('change', updateReturnField);
  updateReturnField();
}

if (homeForm) {
  homeForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const type = tripType ? tripType.value : '';
    const from = fromInput ? fromInput.value.trim() : '';
    const to = toInput ? toInput.value.trim() : '';
    const depart = departDate ? departDate.value : '';
    const ret = returnDate ? returnDate.value : '';

    // Basic validation
    if (!from || !to || !depart) {
      alert('Please enter From, To and Depart date.');
      return;
    }

    if (type !== 'one' && ret && depart && ret < depart) {
      alert('Return date cannot be before Depart date.');
      return;
    }

    // Build query string and redirect to destinations.html
    const params = new URLSearchParams({ type, from, to, depart });
    if (type !== 'one' && ret) params.set('return', ret);

    window.location.href = `destinations.html?${params.toString()}`;
  });
}
