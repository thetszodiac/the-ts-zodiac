
// Create independently twinkling celestial stars
document.addEventListener("DOMContentLoaded", () => {
  const projects = document.querySelector(".projects");
  if (!projects) return;

  const starField = document.createElement("div");
  starField.classList.add("star-field");
  starField.setAttribute("aria-hidden", "true");
  projects.prepend(starField);

  const starCount = 24;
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

    if (reducedMotion) {
      star.style.animation = "none";
      star.style.opacity = "0.2";
    } else {
      const duration = 4 + Math.random() * 4;
      star.style.animationDuration = `${duration}s`;
      star.style.animationDelay = `${-Math.random() * duration}s`;

      star.addEventListener("animationiteration", () => {
        randomPosition(star);
      });
    }

    starField.appendChild(star);
  }
});
