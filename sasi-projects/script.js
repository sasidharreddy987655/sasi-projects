// script.js
const range = document.getElementById('designRange');
const out = document.getElementById('designOutput');

if (range && out) {
  out.textContent = range.value;
  range.addEventListener('input', () => out.textContent = range.value);
}

document.getElementById('feedbackForm').addEventListener('submit', function (e) {
  e.preventDefault();
  // Demo: show a thank-you and log form data
  const fd = new FormData(this);
  console.log('Form data:', Object.fromEntries(fd.entries()));
  alert('Thanks for your feedback! (Demo)');
  this.reset();
  out.textContent = range.value = 7;
});