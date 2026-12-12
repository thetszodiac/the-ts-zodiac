
// Create randomly positioned stars
document.addEventListener("DOMContentLoaded", () => {
  const projects = document.querySelector(".projects");

  if (!projects) return;

  const starField = document.createElement("div");
  starField.classList.add("star-field");
  starField.setAttribute("aria-hidden", "true");

  const starCount = 24;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.classList.add("twinkle-star");

    star.style.left = `${Math.random() * 96 + 2}%`;
    star.style.top = `${Math.random() * 96 + 2}%`;

    starField.appendChild(star);
  }

  projects.prepend(starField);
});
