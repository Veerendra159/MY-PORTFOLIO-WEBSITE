// Typing animation
const text = "Mogili Veerendra Kumar";
let index = 0;
const typing = document.getElementById("typing");

function typeEffect() {
  if (index < text.length) {
    typing.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 120);
  }
}
typeEffect();

// Project filter
function filterProjects(category) {
  document.querySelectorAll(".project").forEach(project => {
    project.style.display =
      category === "all" || project.classList.contains(category)
        ? "block"
        : "none";
  });
}

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();

  const name = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const message = document.getElementById("messageInput").value.trim();
  const error = document.getElementById("error");

  if (!name || !email || !message) {
    error.style.color = "red";
    error.textContent = "All fields are required!";
    return;
  }

  error.style.color = "green";
  error.textContent = "Message sent successfully!";
  e.target.reset();
});

// Mobile menu
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

// Dark mode toggle
document.getElementById("themeToggle").addEventListener("change", e => {
  document.body.classList.toggle("dark", e.target.checked);
});

// Footer year
document.querySelector("footer p").textContent =
  `© ${new Date().getFullYear()} Mogili Veerendra Kumar`;
