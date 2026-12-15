import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Hide the loading screen once the page is ready to look at: fonts loaded and,
// on the home page, the hero video showing its first frame. Never waits longer than 4s.
function heroReady() {
  const video = document.querySelector('video.hero-media');
  if (!video || video.readyState >= 2) return Promise.resolve();
  return new Promise((resolve) => {
    video.addEventListener('loadeddata', resolve, { once: true });
    video.addEventListener('error', resolve, { once: true });
  });
}

const splash = document.getElementById('splash');

// The split runs parallel to the background stripes (-55deg gradient, so the lines lean
// like "/": 0.7px left for every 1px down) and passes through the point where the A and
// the R of the logo meet (x 404, y 186 in the 640 x 372 logo-mark.png).
const LOGO_W = 640;
const SPLIT_X = 404;
const SPLIT_Y = 186;
const STRIPE_SLOPE = -Math.tan((35 * Math.PI) / 180);

// Split the screen along that line (extended to the screen edges) and slide the halves apart.
function openSplash() {
  splash.style.animation = 'none';
  splash.style.opacity = '1';
  splash.style.visibility = 'visible';
  const logo = splash.querySelector('.splash-l img');
  if (logo) {
    const r = logo.getBoundingClientRect();
    const scale = r.width / LOGO_W;
    const px = r.left + SPLIT_X * scale;
    const py = r.top + SPLIT_Y * scale;
    const xAt = (y) => px + STRIPE_SLOPE * (y - py);
    const w = window.innerWidth;
    splash.style.setProperty('--split-top', `${(xAt(0) / w) * 100}%`);
    splash.style.setProperty('--split-bottom', `${(xAt(window.innerHeight) / w) * 100}%`);
  }
  splash.classList.add('splash-split');
  void splash.offsetWidth;
  splash.classList.add('splash-open');
  setTimeout(() => splash.remove(), 650);
}

// Local testing only: open http://localhost:5173/?splash to keep the loading screen up
// (click it to open it). Ignored on the live site.
const forceSplash = import.meta.env.DEV && new URLSearchParams(window.location.search).has('splash');
if (splash && forceSplash) {
  splash.style.animation = 'none';
  splash.style.opacity = '1';
  splash.style.visibility = 'visible';
  splash.style.cursor = 'pointer';
  splash.addEventListener('click', openSplash, { once: true });
} else if (splash) {
  requestAnimationFrame(() => {
    const ready = Promise.all([document.fonts?.ready ?? Promise.resolve(), heroReady()]);
    const cap = new Promise((resolve) => setTimeout(resolve, 4000));
    Promise.race([ready, cap]).then(() => {
      // Loaded before the screen appeared: remove it without anyone seeing it.
      if (Number(getComputedStyle(splash).opacity) === 0) {
        splash.remove();
        return;
      }
      openSplash();
    });
  });
}
