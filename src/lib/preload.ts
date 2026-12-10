import buma2 from "@/assets/buma2.jpg";
import lia2 from "@/assets/lia2.jpg";
import loretta2 from "@/assets/loretta2.jpg";
import siena2 from "@/assets/siena2.jpg";
import pola2 from "@/assets/pola2.jpg";
import mila2 from "@/assets/mila2.jpg";
import legato2 from "@/assets/legato2.jpg";
import simba2 from "@/assets/simba2.png";
import teamLidya from "@/assets/team-lidya.jpg";
import teamNabila from "@/assets/team-nabila.jpg";
import teamRazzaq from "@/assets/team-razzaq.jpg";
import teamHanny from "@/assets/team-hanny.jpg";

/**
 * All images that should be preloaded on app mount,
 * regardless of which page the user lands on.
 */
export const preloadImages = [
  // Homepage hero images
  buma2, lia2, loretta2, siena2, pola2, mila2, legato2, simba2,
  // Team images
  teamLidya, teamNabila, teamRazzaq, teamHanny,
];

/**
 * Call once on app mount to start fetching all critical images
 * into the browser cache immediately.
 */
export function preloadAllImages() {
  preloadImages.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}
