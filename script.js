// Tema gelap/terang
const root = document.documentElement;
const toggleBtn = document.getElementById('toggle-theme');
const storedTheme = localStorage.getItem('theme');
if (storedTheme) {
  document.documentElement.setAttribute('data-theme', storedTheme);
}
toggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// Form kontak (mock)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if (!name || !email || !message) {
    status.textContent = 'Harap isi semua kolom.';
    status.style.color = 'red';
    return;
  }
  // Simulasi pengiriman
  status.textContent = 'Terima kasih! Pesan Anda telah dikirim (simulasi).';
  status.style.color = 'green';
  form.reset();
});