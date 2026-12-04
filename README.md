# 🌱 FloraDesk — Gestion de Pépinière & Météo Agricole

## 📌 Présentation du projet

**FloraDesk** est une application web de gestion de pépinière qui permet de gérer un inventaire de plantes, de suivre les stocks et de consulter les conditions météorologiques d'une ville.

L'objectif est de faciliter le travail quotidien d'un gestionnaire de pépinière grâce à une interface simple, intuitive et responsive.

## ✨ Fonctionnalités

### 🌿 Gestion des plantes
- Affichage de la liste des plantes depuis un fichier JSON.
- Ajout de nouvelles plantes.
- Modification des informations d'une plante.
- Suppression des plantes.
- Validation des formulaires.

### 📊 Tableau de bord
- Affichage des indicateurs clés (KPIs).
- Suivi du nombre total de plantes.
- Suivi des stocks.
- Identification des plantes en stock critique.

### 🔎 Recherche et organisation
- Recherche par nom commun ou nom scientifique.
- Filtrage des plantes par catégorie.
- Tri par nom, prix et quantité.
- Affichage d'un message lorsque la liste ou les résultats sont vides.

### 🌦️ Météo agricole
- Recherche d'une ville.
- Sélection d'une ville parmi les résultats.
- Consultation de la température, de l'humidité, des précipitations et de la vitesse du vent.
- Affichage de conseils d'entretien selon les conditions météorologiques.
- Gestion des erreurs liées à l'API.

## 🛠️ Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript (ES6+)
- JSON
- Fetch API
- Open-Meteo API
- Git & GitHub

## 📸 Captures d'écran

### Tableau de bord
![Tableau de bord](./screenshots/dashboard.png)

### Catalogue des plantes
![Catalogue des plantes](./screenshots/catalogue.png)

### Météo agricole
![Météo agricole](./screenshots/meteo.png)

## 🚀 Installation et lancement

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/karimaa-ab/FloraDesk.git
   ```

2. Accéder au dossier du projet :

   ```bash
   cd FloraDesk
   ```

3. Ouvrir le projet avec Visual Studio Code.

4. Lancer le fichier `index.html` avec l'extension **Live Server**.

## 🌐 API utilisée

FloraDesk utilise les services Open-Meteo :

- **Geocoding API** : recherche des villes et récupération de leurs coordonnées géographiques.
- **Weather Forecast API** : récupération des données météorologiques.

Documentation : https://open-meteo.com/

## 👩‍💻 Réalisation

Projet réalisé individuellement dans le cadre de la formation **YouCode Nador – UM6P**.

**Année :** 2026–2027