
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

const albumProfiles = {
  "Debut": {
    description: "Debut is an album of beginnings - first loves, first heartbreaks, small-town dreams, insecurity, friendship and the dizzying feeling of figuring out who you are. It captures the zodiac at its most youthful - hopeful, opinionated, and endlessly curious - with every sign finding its own way to turn a big feeling into a story."
  },

  "Fearless": {
    description: "Fearless is about taking the leap into growing up, heartbreak, hope, and friendship and finding the courage to feel everything anyway. It captures the zodiac at its most open-hearted - optimistic, adventurous, romantic and resilient - with each sign bringing its own kind of bravery to the thrill and uncertainty of finding out who you’re supposed to be."
  },

  "Speak Now": {
    description: "Speak Now is all about finding your voice - saying what you mean, taking risks, rewriting the ending and refusing to let the important things go unsaid. It captures the zodiac at its most expressive - impulsive, dramatic, and unapologetically honest - with every sign finding its own way to step into the spotlight and finally say what’s on their mind."
  },

  "Red": {
    description: "Red is an album of extremes - there’s all-consuming love, devastating break-ups, freedom, nostalgia and the messy contradictions of early adulthood. It captures the zodiac at its most passionate - reckless, sentimental and ever-changing - with every sign finding its own shade of red somewhere between the rush of falling in love and the ache of letting go."
  },

  "1989": {
    description: "1989 is an album of reinvention - independence, freedom, friendship, longing, new relationships, and stepping boldly into a new version of yourself. It captures the zodiac at its most restless and self-assured - curious, magnetic, adventurous and ready to leave the past behind - every sign finds their own way to embrace the thrill of becoming someone new."
  },

  "reputation": {
    description: "Reputation is all about, well, reputation - desire, revenge, vulnerability, and discovering what and who actually matters when the outside world has already decided who you are. It captures the zodiac at its most defiant and protective - passionate, private, intense and rebellious - with every sign finding its own way to tear down the old narrative and reveal what’s underneath."
  },

  "Lover": {
    description: "Lover is, naturally, about love in all its forms - joy, devotion, flirtation, nostalgia, anxiety and the fear of losing something precious. It captures the zodiac at its most tender and hopeful, but also its most vulnerable - learning that sometimes the hardest part of love is believing you’re allowed to keep it."
  },

  "folklore": {
    description: "folklore is an album of stories, secrets, memories and imagined lives - a world where fact and fiction blur and every emotion becomes part of a larger narrative. It captures the zodiac at its most introspective and elusive - exploring how we remember, romanticise, misunderstand and reinvent the stories we tell about ourselves and others."
  },

  "evermore": {
    description: "evermore is about surviving the things that change us - grief, regret, loneliness, acceptance and the quiet hope that comes after the storm. It captures the zodiac at its most weathered and wise - finding beauty in complexity and reminding us that even when we can’t see the way, we’re still moving forwards."
  },

  "Midnights": {
    description: "Midnights is a collection of sleepless thoughts, old wounds, secret desires, self-sabotage and the uncomfortable truths that surface when the world goes quiet. It captures the zodiac at its most unguarded and contemplative - when every sign is left alone with its memories, its insecurities and the questions it tries not to ask in daylight."
  },

  "The Tortured Poets Department": {
    description: "The Tortured Poets Department is an album of obsession, heartbreak, anger, fantasy, and the messy process of turning pain into art when we romanticise the wreckage and pick apart our own stories. It captures the zodiac at its most unfiltered and self-aware - finding poetry in the places we probably should have left alone."
  },

  "The Anthology": {
    description: "The Anthology is an album of aftermaths - quieter grief, complicated memories, lingering questions and the strange clarity that arrives when the dust finally settles. Where the main album lives in the intensity of the moment, the second half looks back from the other side, capturing the zodiac at its most reflective, haunted and quietly resilient - finding meaning in what remains and making peace with the stories that can’t be rewritten."
  },

  "The Life of a Showgirl": {
    description: "The Life of a Showgirl is all about performance, ambition, glamour, true love and the complicated relationship between the person on stage and the one behind the curtain. It captures the zodiac at its most theatrical, magnetic and unapologetically alive - reclaiming confidence, embracing pleasure, remembering who you were, and rediscovering the best version of yourself after everything that tried to dim your light."
  }
};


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

// Album description

const albumDescription = document.createElement("p");
albumDescription.className = "zodiac-journey";
albumDescription.textContent = albumProfiles[album].description;

results.appendChild(albumDescription);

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

