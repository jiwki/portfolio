/* =========================================================
   JIWON'S PORTFOLIO — a little JavaScript for the motion
   ---------------------------------------------------------
   This file does two things:
   1. Types and erases the landing headline, rotating through phrases.
   2. Plays the bounce on nav buttons before going to the next page.
   (The star spin is pure CSS — see "Nav motion" in style.css.)
   ========================================================= */


// Does this visitor have "Reduce motion" turned on in their settings?
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- 1. Typing headline ----------
   Types a phrase letter by letter, pauses so people can read it,
   erases it, then types the next one. Loops forever. */

// The phrases, in order. Add, remove, or edit lines here.
const phrases = [
  "hi my name is jiwon!",
  "hi i do product design!",
  "hi i design ui!",
  "hi i’m an artist!",
  "hi i’m a new media designer!",
  "hi i'm learning motion!"
];

// Timing (in milliseconds — 1000 = 1 second)
const typeSpeed   = 80;    // time per letter while typing
const eraseSpeed  = 40;    // time per letter while erasing (faster)
const readingTime = 3000;  // how long a finished phrase stays on screen
const gapTime     = 500;   // short pause on the empty line before the next phrase

// The text goes in .typed-text; the blinking cursor sits right after it (see style.css)
const headline = document.querySelector(".typed-text");

if (headline) {
  let phraseNumber = 0;   // which phrase we're on
  let letterCount = 0;    // how many letters are showing right now
  let erasing = false;    // are we typing (false) or erasing (true)?

  // People with "Reduce motion" on just see each full phrase swap in
  if (reduceMotion) {
    setInterval(function () {
      phraseNumber = (phraseNumber + 1) % phrases.length;
      headline.textContent = phrases[phraseNumber];
    }, readingTime);
  } else {
    headline.textContent = ""; // start with an empty line
    setTimeout(typeStep, gapTime);
  }

  // Runs once per letter: adds or removes one letter, then schedules itself again
  function typeStep() {
    // Array.from splits the phrase into letters (handles ’ correctly)
    const letters = Array.from(phrases[phraseNumber]);

    if (!erasing) {
      // TYPING: show one more letter
      letterCount++;
      headline.textContent = letters.slice(0, letterCount).join("");

      if (letterCount === letters.length) {
        // Finished typing — wait so people can read, then start erasing
        erasing = true;
        setTimeout(typeStep, readingTime);
      } else {
        setTimeout(typeStep, typeSpeed);
      }
    } else {
      // ERASING: remove one letter
      letterCount--;
      headline.textContent = letters.slice(0, letterCount).join("");

      if (letterCount === 0) {
        // Fully erased — move to the next phrase (back to the first after the last)
        erasing = false;
        phraseNumber = (phraseNumber + 1) % phrases.length;
        setTimeout(typeStep, gapTime);
      } else {
        setTimeout(typeStep, eraseSpeed);
      }
    }
  }
}


/* ---------- 2. Bouncy nav buttons ----------
   Normally a link changes page instantly, so you'd never see the bounce.
   Here we pause the click, play the bounce, THEN go to the page. */
const navButtons = document.querySelectorAll(".nav-pill");

navButtons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    // Let these clicks work normally (no bounce delay):
    // - Cmd/Ctrl/Shift-click (opening in a new tab or window)
    // - visitors who turned on "Reduce motion"
    if (event.metaKey || event.ctrlKey || event.shiftKey || reduceMotion) {
      return;
    }

    event.preventDefault(); // stop the instant page change

    // Restart the bounce even if it was clicked twice quickly
    button.classList.remove("is-bouncing");
    void button.offsetWidth; // (tiny trick that lets the animation replay)
    button.classList.add("is-bouncing");

    // When the bounce finishes, go to the page
    button.addEventListener("animationend", function () {
      window.location.href = button.href;
    }, { once: true });
  });
});
