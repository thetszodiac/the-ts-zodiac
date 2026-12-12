
// Create regenerating celestial stars
document.addEventListener("DOMContentLoaded", () => {
  const projects = document.querySelector(".projects");

  if (!projects) return;

  const starField = document.createElement("div");
  starField.classList.add("star-field");
  starField.setAttribute("aria-hidden", "true");

  projects.prepend(starField);

  const starCount = 24;
  const stars = [];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function randomPosition(star) {
    star.style.left = `${Math.random() * 96 + 2}%`;
    star.style.top = `${Math.random() * 96 + 2}%`;
  }

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.classList.add("twinkle-star");

    randomPosition(star);

    starField.appendChild(star);
    stars.push(star);

    if (!reducedMotion) {
      star.addEventListener("animationiteration", () => {
        randomPosition(star);
      });
    } else {
      star.style.animation = "none";
      star.style.opacity = "0.25";
    }
  }
});
