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
        if( data.results.length === 0){
            throw new Error("Aucune ville trouvée");
        }
        return data.results;
    }catch(error){
        if(error instanceof TypeError){
            throw new Error("Erreur réseau. Vérifiez votre connexion internet.");
        }
        if(error instanceof SyntaxError){
            throw new Error("Erreur lors de la lecture des données du serveur");
        }
        throw error;
    }
}