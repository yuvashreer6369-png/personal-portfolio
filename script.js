const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const yearSpan = document.getElementById("year");

const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
const SUN_SVG = '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>';

// Set current year in footer
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Restore and toggle theme with Sun / Moon icons
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  if (themeLabel) {
    themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
  if (themeIcon) {
    themeIcon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
  }
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDarkNow = !document.body.classList.contains("dark");
    applyTheme(isDarkNow);
    localStorage.setItem("portfolio-theme", isDarkNow ? "dark" : "light");
  });
}

// Mobile navigation menu toggle
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Highlight active navigation link on scroll
const sections = document.querySelectorAll("main .section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle("active", item.getAttribute("href") === `#${currentId}`);
  });
});

// Contact form handling via Web3Forms
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.textContent = "Sending message...";

    const formData = new FormData(contactForm);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        formStatus.textContent = "Thanks! Your message has been sent to my email.";
        contactForm.reset();
      } else {
        formStatus.textContent = result.message || "Something went wrong. Please try again.";
      }
    } catch (error) {
      formStatus.textContent = "Network error. Please check your connection and try again.";
    }
  });
}