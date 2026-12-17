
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
      frame.style.height = "650px";
      frame.style.border = "0";
      frame.style.backgroundColor = "#000000";
      frame.style.display = "block";
      frame.style.overflow = "hidden";

      // Automatically resize the iframe to fit its content
      frame.addEventListener("load", () => {

        const iframeDocument = frame.contentDocument;

        if (!iframeDocument) return;

        const resizeFrame = () => {
          const height = Math.max(
            iframeDocument.documentElement.scrollHeight,
            iframeDocument.body.scrollHeight
          );

          frame.style.height = `${height}px`;
        };

        // Set the initial height
        resizeFrame();

        // Watch for changes to the content
        const observer = new ResizeObserver(resizeFrame);

        observer.observe(iframeDocument.documentElement);
        observer.observe(iframeDocument.body);

        // Also watch for dynamically added chart results
        const mutationObserver = new MutationObserver(resizeFrame);

        mutationObserver.observe(iframeDocument.body, {
          childList: true,
          subtree: true,
          attributes: true
        });

        // Recheck after fonts and images finish loading
        iframeDocument.fonts.ready.then(resizeFrame);

      });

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

  // Open a generator automatically when selected from site navigation
  const params = new URLSearchParams(window.location.search);
  const requestedGenerator = params.get("generator");

  if (requestedGenerator) {
    const matchingButton = [...buttons].find(
      button => button.dataset.generator === requestedGenerator
    );

    if (matchingButton) {
      matchingButton.click();
    }
  }

});
