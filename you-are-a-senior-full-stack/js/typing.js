const typingTarget = document.querySelector("[data-typing]");
const roles = [
  "Computer Science Engineering Student",
  "Frontend Developer",
  "UI/UX Designer",
  "Problem Solver"
];

if (typingTarget) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    typingTarget.textContent = roles[0];
  } else {
    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeRole() {
      const currentRole = roles[roleIndex];
      typingTarget.textContent = currentRole.slice(0, characterIndex);

      if (!deleting && characterIndex < currentRole.length) {
        characterIndex += 1;
        window.setTimeout(typeRole, 58);
        return;
      }

      if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        window.setTimeout(typeRole, 1350);
        return;
      }

      if (deleting && characterIndex > 0) {
        characterIndex -= 1;
        window.setTimeout(typeRole, 28);
        return;
      }

      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(typeRole, 260);
    }

    typeRole();
  }
}
