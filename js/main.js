// menu mobile 
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("sidebar-close-btn");
const overlay = document.getElementById("sidebar-overlay");

menuBtn.addEventListener("click", function () {
    sidebar.classList.remove("-translate-x-full");
    overlay.classList.remove("hidden");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.focus();
});

closeBtn.addEventListener("click", function () {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
    closeBtn.focus();
});
//=======================================================================
import{obtenirPlantes} from "./plants.js";
import{afficherPlantes} from "./ui.js";

async function chargerPlantes(){
    const plantes = await obtenirPlantes();
    afficherPlantes(plantes);
}
chargerPlantes();

