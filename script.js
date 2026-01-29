// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("nav-open");
  });
}

// Set current year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Helper: open Instagram and copy text to clipboard if possible
function openInstagramWithText(text) {
  const profileUrl = "https://instagram.com/Northpeaksupply";

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      alert("Your message has been copied. When Instagram opens, paste it into a DM to @Northpeaksupply.");
      window.open(profileUrl, "_blank");
    }).catch(() => {
      window.open(profileUrl, "_blank");
    });
  } else {
    window.open(profileUrl, "_blank");
  }
}

function sendToInstagramFromForm() {
  const nameEl = document.querySelector('.contact-form input[placeholder="Your name"]');
  const emailEl = document.querySelector('.contact-form input[placeholder="Your email"]');
  const msgEl = document.querySelector('.contact-form textarea');

  const name = nameEl ? nameEl.value.trim() : "";
  const email = emailEl ? emailEl.value.trim() : "";
  const message = msgEl ? msgEl.value.trim() : "";

  const finalText = `New NorthPeak inquiry:\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;
  openInstagramWithText(finalText);
}

function sendToInstagramFromProduct(itemName, price) {
  const finalText = `NorthPeak product interest:\nItem: ${itemName}\nPrice: ${price}\nCustomer: (add your name here)`;
  openInstagramWithText(finalText);
}
