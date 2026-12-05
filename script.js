
"use strict";

// Project information stored as an array of objects.
const projects = [
  {
    title: "Personal Portfolio Website",
    description: "A sample academic project focused on creating a responsive personal portfolio using modern web technologies.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    category: "Web Development"
  },
  {
    title: "IT Help Desk Support System",
    description: "A proposed help desk system demonstrating how technical support requests could be organized, tracked, and resolved.",
    technologies: ["IT Support", "Troubleshooting", "Documentation"],
    category: "Information Technology"
  },
  {
    title: "Responsive Business Website",
    description: "A sample business website concept designed to provide visitors with accessible information and a consistent user experience.",
    technologies: ["HTML5", "CSS Grid", "Responsive Design"],
    category: "Web Design"
  }
];

// Mobile navigation.
const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav-links");

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  navigation.classList.toggle("open", !isOpen);
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Open navigation menu" : "Close navigation menu"
  );
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Close mobile menu when Escape is pressed.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

// Dark/light theme.
const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");

  themeButton.textContent = isDark ? "☀️" : "🌙";
  themeButton.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );
});

// Render project cards dynamically.
const gallery = document.getElementById("project-gallery");

function renderProjects(projectList) {
  gallery.replaceChildren();

  projectList.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const category = document.createElement("p");
    category.textContent = project.category;

    const tags = document.createElement("div");

    project.technologies.forEach((technology) => {
      const tag = document.createElement("span");
      tag.className = "project-tag";
      tag.textContent = technology;
      tags.appendChild(tag);
    });

    card.append(heading, description, category, tags);
    gallery.appendChild(card);
  });
}

renderProjects(projects);

// Demonstrate JSON.stringify() and JSON.parse().
const projectJSON = JSON.stringify(projects);
const restoredProjects = JSON.parse(projectJSON);

console.log("Projects converted to JSON:", projectJSON);
console.log("Projects restored from JSON:", restoredProjects);

// Contact form validation.
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

function showFeedback(message, isError = false) {
  feedback.textContent = message;
  feedback.style.color = isError ? "#c0392b" : "#2876b9";
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    showFeedback(
      "Please complete all required fields correctly.",
      true
    );
    return;
  }

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();

  if (name.length < 2) {
    showFeedback("Please enter a name with at least two characters.", true);
    return;
  }

  showFeedback(
    `Thank you, ${name}! Your demonstration message was validated successfully. No information was sent or stored.`
  );

  contactForm.reset();
});

// Automatically update the copyright year.
document.getElementById("year").textContent =
  new Date().getFullYear();
