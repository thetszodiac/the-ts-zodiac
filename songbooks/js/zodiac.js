
/* ========================================
   THE TS ZODIAC - ZODIAC SONGBOOK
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
   ZODIAC PROFILES
======================================== */

const zodiacProfiles = {

  Aries: {
    archetype: "The unstoppable rebel",
    journey: "Their Taylor journey is about self-assurance: they are impulsive, passionate, fiercely independent, and refuse to be contained - they turn heartbreak, criticism, and restriction into fuel for their fire."
  },

  Taurus: {
    archetype: "The sensual guardian",
    journey: "Their Taylor journey is about devotion: building a love that feels safe, sacred, and enduring - they crave stability, but beneath that calm exterior is steadfast devotion, quiet intimacy, and timeless commitment."
  },

  Gemini: {
    archetype: "The curious contradiction",
    journey: "Their Taylor journey is about curiosity: collecting experiences, ideas, and versions of reality - they are playful, witty, adaptable, and endlessly fascinated by people and stories that twist and turn."
  },

  Cancer: {
    archetype: "The heart protector",
    journey: "Their Taylor journey is about emotional permanence: they remember every feeling, every detail, and every chapter of life and love - everything from the nostalgia and the quiet devotion, to the ache of what could have been."
  },

  Leo: {
    archetype: "The star yearning to be seen",
    journey: "Their Taylor journey is about recognition: the desire to be loved openly and celebrated fully - but also their vulnerability and quiet desire to be seen, understood, loved, and remembered for who they truly are."
  },

  Virgo: {
    archetype: "The self-analysing fixer",
    journey: "Their Taylor journey is about understanding, fixing, and processing: they observe every detail, search for the reason behind every problem, and often try to repair situations and people long after they should have let go."
  },

  Libra: {
    archetype: "The eternal romantic",
    journey: "Their Taylor journey is about the art of balancing: they seek beauty, harmony, and emotional symmetry, turning love stories into something almost cinematic - while learning that the perfect story is not always the same thing as a perfect reality."
  },

  Scorpio: {
    archetype: "The vengeful truth-seeker",
    journey: "Their Taylor journey is about intensity, loyalty, and transformation: they love with their whole soul, but once trust is broken, they will uncover every hidden truth and turn their pain into power."
  },

  Sagittarius: {
    archetype: "The fearless adventurer",
    journey: "Their Taylor journey is about freedom: both the possibilities it offers, and the pursuit of a life bigger than the one they were handed - they chase experiences, love fiercely, and are always looking toward the next horizon."
  },

  Capricorn: {
    archetype: "The resilient survivor",
    journey: "Their Taylor journey is about endurance, responsibility, and self-mastery: they carry more than people realise, learn from every hardship, and turn pain into the foundation of something stronger."
  },

  Aquarius: {
    archetype: "The unconventional visionary",
    journey: "Their Taylor journey is about individuality, perspective, and reinvention: they stand slightly apart from the crowd, question the rules everyone else accepts, and transform unusual experiences into greater insight."
  },

  Pisces: {
    archetype: "The poetic dreamer",
    journey: "Their Taylor journey is about feeling beyond the surface: love, loss, and longing become timeless stories - living as much in what something meant as in what actually happened."
  }

};

/* ========================================
   PAGE ELEMENTS
======================================== */

const navigation = document.getElementById("zodiac-navigation");
const results = document.getElementById("zodiac-results");

/* ========================================
   CREATE ZODIAC NAVIGATION
======================================== */

zodiacSigns.forEach((sign) => {

  const button = document.createElement("button");

  button.type = "button";
  button.className = "zodiac-button";
  button.textContent = sign;

  button.addEventListener("click", () => {
    showZodiac(sign);
  });

  navigation.appendChild(button);

});

/* ========================================
   DISPLAY SELECTED ZODIAC
======================================== */

function showZodiac(sign) {

  const profile = zodiacProfiles[sign];
  const albums = window.songbookData?.[sign];

  if (!profile || !albums) {
    console.error(`Songbook data not found for ${sign}.`);
    return;
  }

  // Update active navigation button

  document.querySelectorAll(".zodiac-button").forEach((button) => {

    const isActive = button.textContent === sign;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));

  });

  // Clear previous content

  results.innerHTML = "";

  // Zodiac heading

  const heading = document.createElement("h2");
  heading.className = "songbook-zodiac";
  heading.textContent = sign.toUpperCase();

  results.appendChild(heading);

  // Archetype

  const archetype = document.createElement("p");
  archetype.className = "zodiac-archetype";
  archetype.textContent = profile.archetype;

  results.appendChild(archetype);

  // Journey introduction

  const journey = document.createElement("p");
  journey.className = "zodiac-journey";
  journey.textContent = profile.journey;

  results.appendChild(journey);

  // Divider

  const divider = document.createElement("div");
  divider.className = "songbook-divider";

  results.appendChild(divider);

  // Album entries

  albumOrder.forEach((album) => {

    const entry = albums[album];

    if (!entry) {
      console.warn(`${album} entry missing for ${sign}.`);
      return;
    }

    const article = document.createElement("article");
    article.className = "songbook-entry";

    const albumHeading = document.createElement("h3");
    albumHeading.className = "songbook-album";
    albumHeading.textContent = album;

    const songTitle = document.createElement("h4");
    songTitle.className = "songbook-title";
    songTitle.textContent = entry.song;

    const lyric = document.createElement("p");
    lyric.className = "songbook-lyric";
    lyric.textContent = entry.lyric;

    const description = document.createElement("p");
    description.className = "songbook-description";
    descriptionElement.innerHTML = album.description;

    article.appendChild(albumHeading);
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
