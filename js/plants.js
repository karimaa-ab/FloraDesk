// Récupérer les plantes depuis le fichier JSON
export async function obtenirPlantes() {
    try{
        const response =await fetch("./plants.json");
        if(!response.ok){
            throw new Error("Erreur lors du chargement des plantes");
        }
        const data = await response.json();
        return data.plants; 
    }catch(error){
        throw error;
    }
} 
