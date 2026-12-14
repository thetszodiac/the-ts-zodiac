
/* =========================================
   THE TS ZODIAC — BIG THREE GENERATOR
   ========================================= */

/* Generate Big Three songs */

function generateSongs() {

    const sun = document.getElementById("sun").value;
    const rising = document.getElementById("rising").value;
    const moon = document.getElementById("moon").value;

    // Check all three signs have been selected
    if (!sun || !rising || !moon) {
        alert("Please select your Sun, Rising and Moon signs!");
        return;
    }

    // Update result headings
    document.getElementById("sunTitle").textContent = `${sun} Sun`;
    document.getElementById("risingTitle").textContent = `${rising} Rising`;
    document.getElementById("moonTitle").textContent = `${moon} Moon`;

    // Randomly select a song from each placement
    const randomSong = (list) => {
        return list[Math.floor(Math.random() * list.length)];
    };

    document.getElementById("sunSongs").textContent =
        randomSong(songs[sun].Sun);

    document.getElementById("risingSongs").textContent =
        randomSong(songs[rising].Rising);

    document.getElementById("moonSongs").textContent =
        randomSong(songs[moon].Moon);

    // Reveal the results
    const results = document.getElementById("results");
    const card = document.querySelector(".results-card");

    results.style.display = "block";

    // Restart the results-card animation
    card.classList.remove("show");
    void card.offsetWidth;
    card.classList.add("show");

    // Remove any previous sparkles
    document.querySelectorAll(".sparkle").forEach((sparkle) => {
        sparkle.remove();
    });

    // Add new sparkles around the generate button
    const wrapper = document.querySelector(".generate-wrapper");

    const sparklePositions = [
        { top: "-12px", left: "-18px" },
        { top: "-15px", right: "-15px" },
        { bottom: "-8px", left: "5px" },
        { bottom: "-10px", right: "8px" }
    ];

    sparklePositions.forEach((position) => {

        const sparkle = document.createElement("span");

        sparkle.className = "sparkle";
        sparkle.textContent = "✦";

        Object.assign(sparkle.style, position);

        wrapper.appendChild(sparkle);

    });

}


/* Save and share Big Three card */

async function saveBigThree() {

    const card = document.querySelector(".results-card");
    const button = document.getElementById("saveCardButton");

    const songFontSize = window.getComputedStyle(
    card.querySelector(".song")
).fontSize;
    
    const sun = document.getElementById("sun").value;
    const rising = document.getElementById("rising").value;
    const moon = document.getElementById("moon").value;

    const originalButtonText = button.textContent;

    button.disabled = true;
    button.textContent = "creating your card...";

    try {

        // Wait for fonts to finish loading
        await document.fonts.ready;

        // Create the image
        const canvas = await html2canvas(card, {

            backgroundColor: "#171717",
            scale: 2,
            useCORS: true,
            logging: false,

            onclone: (clonedDocument) => {

                const clonedCard =
                    clonedDocument.querySelector(".results-card");

    // Keep the saved card at a consistent width
    clonedCard.style.width = "500px";
    clonedCard.style.maxWidth = "500px";
    clonedCard.style.boxSizing = "border-box";
               
                // Ensure the saved card uses the new TS Zodiac palette
                clonedCard.style.backgroundColor = "#171717";
                clonedCard.style.color = "#F3EBD9";
                clonedCard.style.borderColor = "#9B8B6B";
                clonedCard.style.outlineColor = "#746B57";
                clonedCard.style.opacity = "1";
                clonedCard.style.transform = "none";
                clonedCard.style.animation = "none";

                clonedCard.querySelector(".results-heading").style.color =
                    "#D0C3A3";

                clonedCard.querySelectorAll(".result h2").forEach((heading) => {
                    heading.style.color = "#9B8B6B";
                });

                clonedCard.querySelectorAll(".song").forEach((song) => {
    song.style.color = "#F3EBD9";
    song.style.fontSize = songFontSize;
});

                clonedCard.querySelector(".card-footer").style.color =
                    "#746B57";

                clonedCard.querySelectorAll(".card-footer a").forEach((link) => {
                    link.style.color = "#9B8B6B";
                    link.style.borderBottomColor = "#746B57";
                });

                clonedCard.querySelectorAll(".result").forEach((result) => {
                    result.style.borderColor = "#746B57";
                });

            }

        });

        // Convert canvas to PNG
        const blob = await new Promise((resolve, reject) => {

            canvas.toBlob((result) => {

                if (result) {
                    resolve(result);
                } else {
                    reject(new Error("Could not create image."));
                }

            }, "image/png");

        });

        // Create filename
        const filename =
            `ts-zodiac-big-three-${sun}-${rising}-${moon}.png`
                .toLowerCase()
                .replace(/\s+/g, "-");

        const file = new File(
            [blob],
            filename,
            { type: "image/png" }
        );

        // Use the native share menu where supported
        if (
            navigator.canShare &&
            navigator.canShare({ files: [file] }) &&
            navigator.share
        ) {

            await navigator.share({
                files: [file],
                title: "My TS Zodiac Big Three"
            });

        } else {

            // Otherwise download the image
            const imageUrl = URL.createObjectURL(blob);

            const downloadLink = document.createElement("a");

            downloadLink.href = imageUrl;
            downloadLink.download = filename;

            document.body.appendChild(downloadLink);
            downloadLink.click();
            downloadLink.remove();

            URL.revokeObjectURL(imageUrl);

        }

    } catch (error) {

        // Ignore cancellations of the native share menu
        if (error.name !== "AbortError") {

            console.error("Unable to save card:", error);

            alert("Sorry, something went wrong while creating your card. Please try again.");

        }

    } finally {

        button.disabled = false;
        button.textContent = originalButtonText;

    }

}

// Make functions available to the HTML buttons
window.generateSongs = generateSongs;
window.saveBigThree = saveBigThree;
