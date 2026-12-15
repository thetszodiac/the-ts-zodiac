
/* ========================================
   THE TS ZODIAC - ALBUM SONGBOOK
======================================== */

const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];

const albumOrder = [
  "Debut",
  "Fearless",
  "Speak Now",
  "Red",
  "1989",
  "reputation",
  "Lover",
  "folklore",
  "evermore",
  "Midnights",
  "The Tortured Poets Department",
  "The Anthology",
  "The Life of a Showgirl"
];

/* ========================================
   PAGE ELEMENTS
======================================== */

const navigation = document.getElementById("album-navigation");
const results = document.getElementById("album-results");

/* ========================================
   CREATE ALBUM NAVIGATION
======================================== */

albumOrder.forEach((album) => {

  const button = document.createElement("button");

  button.type = "button";
  button.className = "zodiac-button";
  button.textContent = album;

  button.addEventListener("click", () => {
    showAlbum(album);
  });

  navigation.appendChild(button);

});

/* ========================================
   DISPLAY SELECTED ALBUM
======================================== */

function showAlbum(album) {

  // Update active navigation button

  document.querySelectorAll("#album-navigation .zodiac-button").forEach((button) => {

    const isActive = button.textContent === album;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));

  });

  // Clear previous content

  results.innerHTML = "";

  // Album heading

  const heading = document.createElement("h2");
  heading.className = "songbook-zodiac";
  heading.textContent = album.toUpperCase();

  results.appendChild(heading);

  // Divider

  const divider = document.createElement("div");
  divider.className = "songbook-divider";

  results.appendChild(divider);

  // Zodiac entries

  zodiacSigns.forEach((sign) => {

    const entry = window.songbookData?.[sign]?.[album];

    if (!entry) {
      console.warn(`${album} entry missing for ${sign}.`);
      return;
    }

    const article = document.createElement("article");
    article.className = "songbook-entry";

    // Zodiac sign label

    const signHeading = document.createElement("h3");
    signHeading.className = "songbook-album";
    signHeading.textContent = sign;

    // Song title

    const songTitle = document.createElement("h4");
    songTitle.className = "songbook-title";
    songTitle.textContent = entry.song;

    // Lyric

    const lyric = document.createElement("p");
    lyric.className = "songbook-lyric";
    lyric.textContent = entry.lyric;

    // Description

    const description = document.createElement("p");
    description.className = "songbook-description";
    description.textContent = entry.description;

    article.appendChild(signHeading);
    article.appendChild(songTitle);
    article.appendChild(lyric);
    article.appendChild(description);

    // Optional second choice

    if (entry.secondChoice) {

      const alternative = document.createElement("p");
      alternative.className = "songbook-alternative";
      alternative.textContent = `Second choice: ${entry.secondChoice}`;

      article.appendChild(alternative);

    }

    results.appendChild(article);

    // Back to top link

    const backToTop = document.createElement("a");
    backToTop.className = "songbook-back-top";
    backToTop.href = "#top";
    backToTop.textContent = "Back to top ↑";

    results.appendChild(backToTop);

  });

  // Reveal results

  results.hidden = false;

}

