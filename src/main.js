import "@fontsource/audiowide";
import "./style.css";
import { createIcons, icons } from "lucide";
import "./contact.js";
import "./galerie.js";
import { gsapAnimations } from "./gsap.js";
import ambianceUrl from "./assets/audio/ambiance_jeu.mp3";

createIcons({ icons });

// Thème clair / sombre avec localStorage
const savedTheme = localStorage.getItem("theme") || "night";
document.documentElement.setAttribute("data-theme", savedTheme);

const themeToggle = document.querySelector(".theme-controller");
if (themeToggle) {
  themeToggle.checked = savedTheme === "winter";
  themeToggle.addEventListener("change", () => {
    const newTheme = themeToggle.checked ? "winter" : "night";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });
}

const heroVideo = document.getElementById("hero-bg-video");
if (heroVideo) {
  heroVideo.muted = true;
  heroVideo.play().catch(() => {});
}

// Musique d'ambiance + bouton son (activer / couper)
const bgm = new Audio(ambianceUrl);
bgm.loop = true;
bgm.volume = 0.35;

const soundBtn = document.getElementById("toggle-sound");
let isMuted = true;

if (soundBtn) {
  soundBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    soundBtn.textContent = isMuted ? "Son : OFF" : "Son : ON";

    if (isMuted) {
      bgm.pause();
    } else {
      bgm.play().catch((err) => {
        console.error("Impossible de lancer la musique :", err);
      });
    }
  });
}

gsapAnimations();
