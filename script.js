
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

  function scheduleTwinkle(star, initial = false) {
    const wait = initial
      ? Math.random() * 2000
      : 1800 + Math.random() * 4500;

    setTimeout(() => {
      randomPosition(star);

      star.style.opacity = (
        0.12 + Math.random() * 0.28
      ).toFixed(2);

      const visibleTime = 900 + Math.random() * 1800;

      setTimeout(() => {
        star.style.opacity = "0";

        // Allow the fade-out to finish before the next appearance
        setTimeout(() => {
          scheduleTwinkle(star);
        }, 1500);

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
      scheduleTwinkle(star, true);
    }
  }
});

// Reveal the universe when Explore is clicked
document.addEventListener("DOMContentLoaded", () => {
  const exploreButton = document.querySelector(".hero-link");
  const projects = document.querySelector(".projects");

  if (!exploreButton || !projects) return;

  exploreButton.addEventListener("click", (event) => {
    event.preventDefault();

    projects.classList.add("is-visible");

    projects.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth",
      block: "start"
    });
  });
});

