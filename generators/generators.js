
/* =========================================
   THE TS ZODIAC — GENERATORS
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const buttons = document.querySelectorAll(".generator-button");
  const display = document.querySelector("#generator-display");

  if (!buttons.length || !display) return;

  buttons.forEach((button) => {

    button.addEventListener("click", () => {

      const generator = button.dataset.generator;

      // Update the active button
      buttons.forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      // Reveal the display area
      display.hidden = false;

      // Clear the previous generator
      display.innerHTML = "";

      // Create the selected generator frame
      const frame = document.createElement("iframe");

      frame.src = `${generator}/index.html`;
      frame.title = button.querySelector(".button-title").textContent;
      frame.loading = "lazy";

      frame.style.width = "100%";
      frame.style.minHeight = "900px";
      frame.style.border = "0";
      frame.style.display = "block";

      display.appendChild(frame);

      // Scroll the generator into view
      display.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

    });

  });

});

