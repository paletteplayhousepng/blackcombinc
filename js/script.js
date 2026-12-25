// BlackCombInc interactions
// IMPORTANT: Replace this value with the artist's real commission email address.
const COMMISSION_EMAIL = "YOUR_EMAIL_HERE";

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  nav.classList.toggle("is-open", !open);
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Reading progress line.
const progress = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percent}%`;
}, { passive: true });

// Portfolio preview dialog.
const dialog = document.querySelector("#artDialog");
const dialogTitle = document.querySelector("#dialogTitle");
const dialogCategory = document.querySelector("#dialogCategory");
document.querySelectorAll(".art-card").forEach(card => {
  card.addEventListener("click", () => {
    dialogTitle.textContent = card.dataset.title;
    dialogCategory.textContent = card.dataset.category;
    dialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

// Commission enquiry: opens the visitor's email app once the artist email is configured.
document.querySelector("#commissionForm").addEventListener("submit", event => {
  event.preventDefault();
  const note = document.querySelector("#formNote");
  if (COMMISSION_EMAIL === "YOUR_EMAIL_HERE" || !COMMISSION_EMAIL.includes("@")) {
    note.textContent = "The form is ready. Add the artist's real email address in js/script.js (COMMISSION_EMAIL) to receive enquiries.";
    note.classList.add("form-warning");
    return;
  }

  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`BlackCombInc enquiry: ${form.get("project")}`);
  const body = encodeURIComponent(
    `Name: ${form.get("name")}\nEmail: ${form.get("email")}\nEnquiry: ${form.get("project")}\n\nProject details:\n${form.get("message")}`
  );
  window.location.href = `mailto:${COMMISSION_EMAIL}?subject=${subject}&body=${body}`;
});

document.querySelector("#year").textContent = new Date().getFullYear();
