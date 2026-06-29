const navToggle = document.querySelector("[data-nav-toggle]");
const navPanel = document.querySelector("[data-nav-panel]");
const navLinks = document.querySelectorAll(".nav-links a");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function closeNavigation() {
  document.body.classList.remove("nav-open");
  navPanel?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
  navToggle?.setAttribute("aria-label", "Open navigation menu");
}

navToggle?.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  document.body.classList.toggle("nav-open", !isOpen);
  navPanel?.classList.toggle("is-open", !isOpen);
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
  }
});

if (motionAllowed && parallaxItems.length) {
  let pointerX = 0;
  let pointerY = 0;
  let ticking = false;

  function updateParallax() {
    parallaxItems.forEach((item) => {
      const strength = Number(item.dataset.parallax) || 0.03;
      item.style.transform = `translate3d(${pointerX * strength}px, ${pointerY * strength}px, 0)`;
    });
    ticking = false;
  }

  window.addEventListener("pointermove", (event) => {
    pointerX = event.clientX - window.innerWidth / 2;
    pointerY = event.clientY - window.innerHeight / 2;

    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  });
}
