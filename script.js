// Create gently drifting celestial stars
document.addEventListener("DOMContentLoaded", () => {
  const projects = document.querySelector(".projects");

  if (!projects) return;

  const starField = document.createElement("div");
  starField.classList.add("star-field");
  starField.setAttribute("aria-hidden", "true");

  projects.prepend(starField);

  const starCount = 24;
  const stars = [];

  function moveStar(star) {
    star.style.left = `${Math.random() * 96 + 2}%`;
    star.style.top = `${Math.random() * 96 + 2}%`;
    star.style.opacity = (Math.random() * 0.3 + 0.12).toFixed(2);
  }

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.classList.add("twinkle-star");

    star.style.left = `${Math.random() * 96 + 2}%`;
    star.style.top = `${Math.random() * 96 + 2}%`;

    starField.appendChild(star);
    stars.push(star);
  }

  // Respect reduced-motion preferences
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    stars.forEach(star => {
      star.style.opacity = "0.25";
    });
    return;
  }

  // Move each star independently
  stars.forEach((star, index) => {
    function drift() {
      moveStar(star);

      const nextMove = Math.random() * 5000 + 4000;
      setTimeout(drift, nextMove);
    }

    setTimeout(drift, Math.random() * 5000 + 2000);
  });
});
