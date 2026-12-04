export function rechercherPlantes(plantes ,motCle){
    const plantesFiltrer = plantes.filter(function(plant){
        return plant.name.toLowerCase().includes(motCle.toLowerCase()) ||plant.scientificName.toLowerCase().includes(motCle.toLowerCase());
    })
    return plantesFiltrer;
}

export function filtrerParCategorie(plantes, categorie){
    if(categorie === "all"){
        return plantes;
    }else{
        const plantesFilterCategory = plantes.filter(function(plant){
            return plant.category === categorie;
        });
        return plantesFilterCategory;
    }    
}

export function trierPlantes(plantes, critere){
    const plantesTriees = [...plantes];
    if(critere === "name-asc"){
        plantesTriees.sort(function(a,b){
            return a.name.localeCompare(b.name);
        });
    }else if(critere === "name-desc"){
        plantesTriees.sort(function(a,b){
            return b.name.localeCompare(a.name);
        });
    }else if(critere === "price-asc"){    
        plantesTriees.sort(function(a,b){
            return a.price - b.price;
        });

    }else if(critere === "price-desc"){
        plantesTriees.sort(function(a,b){
            return b.price - a.price;
        });
    }else if(critere === "quantity-asc"){
        plantesTriees.sort(function(a,b){
            return a.quantity - b.quantity;
        });
    } 
    return plantesTriees;       
}
