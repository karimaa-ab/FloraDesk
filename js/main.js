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
overlay.addEventListener("click", function () {
    sidebar.classList.add("-translate-x-full");
    overlay.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
});
//=======================================================================
import{obtenirPlantes} from "./plants.js";
import{afficherPlantes} from "./ui.js";
import {
    validerNom,
    validerPrix,
    validerQuantite,
    validerCategorie,
    validerExposition,
    validerImage
} from "./validation.js";
import{mettreAJourDashboard} from "./dashboard.js";
import { obtenirCoordonneesVille, obtenirMeteo } from "./weather.js";
import {rechercherPlantes, filtrerParCategorie, trierPlantes} from "./filters.js";

const openDialogBtn = document.getElementById("add-plant-btn");
const plantDialog = document.getElementById("plant-dialog");
const plantName = document.getElementById("plant-name");
const plantCategory = document.getElementById("plant-category");
const plantPrice = document.getElementById("plant-price");
const plantExposure = document.getElementById("plant-exposure");
const plantQuantity = document.getElementById("plant-quantity");
const nameError = document.getElementById("name-error");
const categoryError = document.getElementById("category-error");
const priceError = document.getElementById("price-error");
const exposureError = document.getElementById("exposition-error");
const quantityError = document.getElementById("quantity-error");
const plantForm = document.getElementById("plant-form");
const plantImage = document.getElementById("plant-image");
const imageError = document.getElementById("image-error");
const cancelDialogBtn = document.getElementById("cancel-dialog-btn");
const listPlantes = document.getElementById("plants-container");
const submitPlantBtn = document.getElementById("submit-plant-btn");
const cityInput = document.getElementById("city-input");
const btnSearchWeather = document.getElementById("search-weather-btn");
const weatherResult = document.getElementById("weather-result");
const citySelection = document.getElementById("city-selection");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortSelect = document.getElementById("trier-par");


let plantes = [];
let planteModification = null;
async function chargerPlantes(){
    try{
        plantes = await obtenirPlantes();
        afficherPlantes(plantes);
        mettreAJourDashboard(plantes);
    }catch(error){
        console.error("Erreur :", error);
        listPlantes.textContent = "Erreur lors du chargement des plantes. Veuillez réessayer plus tard.";
    }
}
chargerPlantes();

// Ouvrir le formulaire d'ajout
openDialogBtn.addEventListener("click", function() {
    planteModification = null;
    plantForm.reset();
    submitPlantBtn.textContent = "Ajouter";
    plantDialog.showModal();
});

// Validation du nom en temps réel
plantName.addEventListener("input", function(){
    const valide = validerNom(plantName.value);
    if(!valide){
        nameError.textContent = "Nom invalide";
    }else{
        nameError.textContent= "";
    }
});
// Validation du prix en temps réel
plantPrice.addEventListener("input", function(){
    const valide = validerPrix(plantPrice.value);
    if(!valide){
        priceError.textContent = "Prix invalide";
    }else{
        priceError.textContent= "";
    }
});
// Validation de la Quantité en temps réel
plantQuantity.addEventListener("input", function(){
    const valide = validerQuantite(plantQuantity.value);
    if(!valide){
        quantityError.textContent = "Quantité invalide";
    }else{
        quantityError.textContent= "";
    }
});
// Validation de tous les champs à la soumission
plantForm.addEventListener("submit",function(event){
    event.preventDefault();

    const nomValide = validerNom(plantName.value);
    const categorieValide = validerCategorie(plantCategory.value);
    const expositionValide = validerExposition(plantExposure.value);
    const prixValide = validerPrix(plantPrice.value);
    const quantiteValide = validerQuantite(plantQuantity.value);
    const imageValide = validerImage(plantImage.value);

    if (!nomValide) {
        nameError.textContent = "Nom invalide.";
    } else {
        nameError.textContent = "";
    }

    if (!prixValide) {
        priceError.textContent = "Prix invalide.";
    } else {
        priceError.textContent = "";
    }

    if (!quantiteValide) {
        quantityError.textContent = "Quantité invalide.";
    } else {
        quantityError.textContent = "";
    }

    if (!categorieValide) {
        categoryError.textContent = "Veuillez saisir une catégorie.";
    } else {
        categoryError.textContent = "";
    }

    if (!expositionValide) {
        exposureError.textContent = "Veuillez choisir une exposition.";
    } else {
        exposureError.textContent = "";
    }

    if (!imageValide) {
        imageError.textContent = "URL de l'image invalide.";
    } else {
        imageError.textContent = "";
    }

    if ( !nomValide ||!categorieValide ||!expositionValide ||!prixValide ||!quantiteValide ||!imageValide) {
        return;
    }
    if(planteModification){
        planteModification.name = plantName.value.trim();
        planteModification.category = plantCategory.value.trim();
        planteModification.exposition = plantExposure.value;
        planteModification.quantity = Number(plantQuantity.value);
        planteModification.price = Number(plantPrice.value);
        planteModification.image = plantImage.value.trim();
    }else{
        const nouvellePlante = {
        id: crypto.randomUUID(),
        name: plantName.value.trim(),
        category: plantCategory.value.trim(),
        exposition: plantExposure.value,
        quantity: Number(plantQuantity.value),
        price: Number(plantPrice.value),
        image: plantImage.value.trim()
        };
        plantes.push(nouvellePlante);
    }
    afficherPlantes(plantes);
    mettreAJourDashboard(plantes);
    planteModification = null;
    plantForm.reset();
    plantDialog.close();
});
// Fermer le formulaire avec le bouton Annuler
cancelDialogBtn.addEventListener("click", function() {
    plantDialog.close();
});
// Gestion du clic sur le bouton Modifier et supprimer 
listPlantes.addEventListener("click",function(event){
    if(event.target.classList.contains("btn-modifier")){
        const id = event.target.dataset.id;
        const planteAModifier = plantes.find(function(plant){
            return plant.id === id;
        });
        planteModification = planteAModifier;
        submitPlantBtn.textContent = "Modifier";
        plantName.value = planteAModifier.name;
        plantCategory.value = planteAModifier.category;
        plantExposure.value = planteAModifier.exposition;
        plantQuantity.value = planteAModifier.quantity;
        plantPrice.value = planteAModifier.price;
        plantImage.value = planteAModifier.image || "";
        plantDialog.showModal();
    }else if(event.target.classList.contains("btn-supprimer")){
        const id = event.target.dataset.id;
        const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
        if(confirmation){
            plantes = plantes.filter(function(plant){
                return plant.id !== id;
            });
            afficherPlantes(plantes);
            mettreAJourDashboard(plantes);
        }
    }
});

// Météo
btnSearchWeather.addEventListener("click",async function(){
    const city = cityInput.value.trim();
    if(city === ""){
        weatherResult.textContent = "Veuillez saisir une ville.";
        return;
    }
    try{
        weatherResult.textContent = "Chargement de la météo... ⏳"
        const villes = await obtenirCoordonneesVille(city);
        citySelection.replaceChildren();
        const selectVille = document.createElement("select");
        selectVille.id = "select-ville";
        citySelection.appendChild(selectVille);
        const optionVide = document.createElement("option");
        optionVide.value = "";
        optionVide.textContent = "Choisissez une ville";
        optionVide.selected = true;
        optionVide.disabled = true;
        selectVille.appendChild(optionVide);
        villes.forEach(function(ville) {
           const option = document.createElement("option");
           option.value = `${ville.latitude},${ville.longitude}`;
           option.textContent = `${ville.name}, ${ville.country}`;
           selectVille.appendChild(option);
        });
        selectVille.addEventListener("change", async function(){
            try{
                const coordonnees = selectVille.value;
                const resultat = coordonnees.split(",");
                const latitude = resultat[0];
                const longitude = resultat[1];
                const meteo = await obtenirMeteo(latitude, longitude);
                let conseil = "Arrosage normal selon les besoins des plantes.";
                if(meteo.precipitation > 0){
                    conseil = "Réduire l'arrosage : des précipitations sont en cours.";
                }
                else if(meteo.temperature_2m >= 30){
                    conseil = "Surveiller l'humidité du sol et arroser si nécessaire.";
                }
                weatherResult.innerHTML = 
                   `<div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 ">
                        <h3 class="text-xl font-bold mb-4">Météo</h3>

                        <p> 🌡️ Température : ${meteo.temperature_2m} °C</p>
                        <p> 💧 Humidité : ${meteo.relative_humidity_2m} %</p>
                        <p> 🌧️ Précipitations : ${meteo.precipitation} mm</p>
                        <p> 💨 Vent : ${meteo.wind_speed_10m} km/h</p>
                        <p class="font-semibold text-green-500"> 🌱 Conseil d'entretien : ${conseil}</p>
                    </div>` ;
            }catch(error){
                weatherResult.textContent = error.message;
            }        
        });
    }catch(error){
        weatherResult.textContent = error.message;
    }    
});
// Gérer la recherche dynamique des plantes
function actualiserAffichage(){
    const motCle = searchInput.value.trim();
    let plantesFiltrees = rechercherPlantes(plantes, motCle);
    const categorie = categoryFilter.value;
    plantesFiltrees = filtrerParCategorie(plantesFiltrees, categorie);
    const critereTri = sortSelect.value;
    plantesFiltrees = trierPlantes(plantesFiltrees, critereTri);
    afficherPlantes(plantesFiltrees);
}
searchInput.addEventListener("input", function(){
    actualiserAffichage();
});
categoryFilter.addEventListener("change", function(){
    actualiserAffichage();
});
sortSelect.addEventListener("change", function(){
    actualiserAffichage();
});
