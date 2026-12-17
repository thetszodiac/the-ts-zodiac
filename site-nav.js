
/* =========================================
   THE TS ZODIAC — SHARED SITE NAVIGATION
========================================= */

(() => {
  const script = document.currentScript;
  const root = script.dataset.root || './';

  const header = document.querySelector('header');

  if (!header) {
    console.warn('Site navigation: no header found.');
    return;
  }

  // Create the hamburger button
  const menuToggle = document.createElement('button');
  menuToggle.className = 'menu-toggle';
  menuToggle.id = 'menuToggle';
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-controls', 'siteMenu');

  menuToggle.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
  `;

  header.appendChild(menuToggle);

  // Create the backdrop
  const menuBackdrop = document.createElement('div');
  menuBackdrop.className = 'menu-backdrop';
  menuBackdrop.id = 'menuBackdrop';

  // Create the navigation drawer
  const siteMenu = document.createElement('nav');
  siteMenu.className = 'site-menu';
  siteMenu.id = 'siteMenu';
  siteMenu.setAttribute('aria-label', 'Main navigation');

  siteMenu.innerHTML = `
    <div class="menu-header">
      <span>THE TS ZODIAC</span>
      <button class="menu-close"
              id="menuClose"
              aria-label="Close navigation menu">
        &times;
      </button>
    </div>

    <div class="menu-links">

      <a class="menu-direct-link" href="${root}index.html">
        Home
      </a>

      <details class="menu-group">
        <summary>Generators</summary>
        <div class="submenu">
          <a href="${root}generators/index.html?generator=birth-chart">Birth Chart</a>
          <a href="${root}generators/index.html?generator=big-three">Big Three</a>
          <a href="${root}generators/index.html?generator=surprise-songs">Surprise Songs</a>
        </div>
      </details>

      <details class="menu-group">
        <summary>Songbooks</summary>
        <div class="submenu">
          <a href="${root}songbooks/zodiac.html">By Zodiac Sign</a>
          <a href="${root}songbooks/albums.html">By Album</a>
        </div>
      </details>

      <a class="menu-direct-link" href="${root}about.html">
        About
      </a>

    </div>
  `;

  // Add navigation elements to the page
  document.body.appendChild(menuBackdrop);
  document.body.appendChild(siteMenu);

  const menuClose = document.getElementById('menuClose');

  // Open the menu
  function openMenu() {
    siteMenu.classList.add('is-open');
    menuBackdrop.classList.add('is-visible');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  }

  // Close the menu
  function closeMenu() {
    siteMenu.classList.remove('is-open');
    menuBackdrop.classList.remove('is-visible');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  menuToggle.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);
  menuBackdrop.addEventListener('click', closeMenu);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });
})();
