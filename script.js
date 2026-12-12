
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

  function scheduleTwinkle(star) {
    const wait = 500 + Math.random() * 5000;

    setTimeout(() => {
      randomPosition(star);

      star.style.opacity = (
        0.12 + Math.random() * 0.28
      ).toFixed(2);

      const visibleTime = 700 + Math.random() * 1600;

      setTimeout(() => {
        star.style.opacity = "0";
        scheduleTwinkle(star);
      }, visibleTime);

    }, wait);
  }

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.classList.add("twinkle-star");

    randomPosition(star);
    starField.appendChild(star);

    if (reducedMotion) {
      star.style.opacity = "0.2";
    } else {
      scheduleTwinkle(star);
    }
  }
});
