// Récupérer les coordonnées géographiques (latitude et longitude) d'une ville à partir de son nom.
export async function obtenirCoordonneesVille(ville){
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=10&language=fr&format=json`;
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("Erreur HTTP lors de la recherche de la ville")
        }
        const data = await response.json();
        if(data.error === true){
            throw new Error(data.reason);
        }
        if(!data.results ||  data.results.length === 0){
            throw new Error("Aucune ville trouvée");
        }
        return data.results;
    }catch(error){
        console.log(error);
        if(error instanceof TypeError){
            throw new Error("Erreur réseau. Vérifiez votre connexion internet.");
        }
        if(error instanceof SyntaxError){
            throw new Error("Erreur lors de la lecture des données du serveur");
        }
        throw error;
    }
}
// Récupérer les conditions météorologiques actuelles à partir des coordonnées géographiques de la ville.
export async function obtenirMeteo(latitude, longitude){
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&timezone=auto`;
    try{
        const response = await fetch(url);
        if(!response.ok){
            throw new Error("Erreur HTTP");
        }
        const data = await response.json();
        if(data.error === true){
            throw new Error(data.reason);
        }
        return data.current;
    }catch(error){
        if(error instanceof TypeError){
            throw new Error("Erreur réseau. Vérifiez votre connexion internet.");
        }
        if(error instanceof SyntaxError){
            throw new Error("Erreur lors de la lecture des données du serveur")
        }
        throw error;
    }
}
