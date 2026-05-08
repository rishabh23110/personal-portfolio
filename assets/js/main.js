const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const typedTitle = document.querySelector("#typed-title");
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const assistantButton = document.querySelector(".assistant-button");

const titles = [
  "Aspiring Full-Stack Developer",
  "AI Application Enthusiast",
  "DSA-Focused Problem Solver",
];

let titleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeHeroTitle() {
  const currentTitle = titles[titleIndex];

  if (deleting) {
    charIndex -= 1;
  } else {
    charIndex += 1;
  }

  typedTitle.textContent = currentTitle.slice(0, charIndex);

  let delay = deleting ? 38 : 68;

  if (!deleting && charIndex === currentTitle.length) {
    delay = 1450;
    deleting = true;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    delay = 380;
  }

  window.setTimeout(typeHeroTitle, delay);
}

function handleHeaderState() {
  header.classList.toggle("scrolled", window.scrollY > 18);
}

function closeMobileNav() {
  document.body.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navItems.forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

window.addEventListener("scroll", handleHeaderState, { passive: true });
handleHeaderState();
typeHeroTitle();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal, .skill-card").forEach((element) => {
  revealObserver.observe(element);
});

const sections = document.querySelectorAll("main section[id]");
const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navItems.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-45% 0px -45% 0px" }
);

sections.forEach((section) => activeObserver.observe(section));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.reset();
  formStatus.textContent = "Thanks. Your message is ready to be connected to a backend.";

  window.setTimeout(() => {
    formStatus.textContent = "";
  }, 4200);
});

assistantButton.addEventListener("click", () => {
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  formStatus.textContent = "Hi, I can help you start the conversation here.";
  form.querySelector("input[name='name']").focus({ preventScroll: true });

  window.setTimeout(() => {
    formStatus.textContent = "";
  }, 3600);
});
