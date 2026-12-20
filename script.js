const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('#navLinks a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const destination = document.getElementById('destination').value;
  document.getElementById('formMessage').textContent =
    `Thank you, ${name}! Your interest in ${destination} has been noted.`;
  this.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
