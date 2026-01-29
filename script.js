// Mobile nav
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Year in footer
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Helpers to open Instagram with pre-filled text (user pastes it)
function openInstagramWithMessage(message) {
  const igUrl = 'https://instagram.com/Northpeaksupply';
  // Try to copy text, then open IG
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(message).finally(() => {
      alert('Your message was copied. When Instagram opens, paste it into a DM to @Northpeaksupply.');
      window.open(igUrl, '_blank');
    });
  } else {
    window.open(igUrl, '_blank');
  }
}

function openIGForProduct() {
  const msg = 'Hi NorthPeak Supply – I want to reserve the Air Jordan 4 Retro Winter “Loyal Blue” in size 9 for $450 CAD. Is it still available?';
  openInstagramWithMessage(msg);
}

function openIGFromForm() {
  const name = document.getElementById('name')?.value || '';
  const email = document.getElementById('email')?.value || '';
  const message = document.getElementById('message')?.value || '';

  const combined = `New inquiry for NorthPeak Supply:\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
  openInstagramWithMessage(combined);
}
