export function afficherPlantes(plantes){
    const listPlantes = document.getElementById("plants-container");
    listPlantes.replaceChildren();
    const etatVide = document.getElementById("etat-vide");
    if(plantes.length === 0){
        etatVide.classList.remove("hidden");
        return;
    } else {
        etatVide.classList.add("hidden");
    }    
    plantes.forEach(function(plant) {
            const carte = document.createElement("article");
            carte.className= "border border-gray-100 rounded-xl p-3 hover:shadow-md transition";
            const contImg = document.createElement("div");
            contImg.className ="rounded-lg h-40 w-full flex items-center justify-center";
            if(plant.image){
                const image = document.createElement("img");
                image.setAttribute("src", plant.image);
                image.setAttribute("alt", plant.name);
                image.className = "h-full w-full object-cover shadow-sm rounded-lg";
                contImg.appendChild(image);
                carte.appendChild(contImg);
            }
            const titre = document.createElement("h3");
            titre.textContent= plant.name;
            titre.className= "font-bold mt-4";
            const category = document.createElement("p");
            category.textContent = plant.category;
            category.className = "text-gray-400 text-sm";
            carte.appendChild(titre);
            carte.appendChild(category);
            const exposition =document.createElement("p");
            exposition.textContent = plant.exposition;
            exposition.className= "text-green-900  mt-2" ;
            carte.appendChild(exposition);
            const prixQte = document.createElement("div");
            prixQte.className=" flex justify-around gap-2 items-center mt-4";
            const prix = document.createElement("p");
            prix.textContent = plant.price + " MAD";
            prix.className =" text-green-700 font-bold mt-2";
            const quantity = document.createElement("p");
            quantity.textContent = " Quantité "+ plant.quantity;
            quantity.className ="bg-gray-100 text-black text-sm font-semibold rounded-full mt-2 p-2";
            prixQte.appendChild(prix);
            prixQte.appendChild(quantity);
            if(plant.quantity <= 5){
                const Critique = document.createElement("p");
                Critique.textContent = "Stock critique";
                Critique.className = "font-semibold text-red-500 bg-[#F9F5F0] mt-2 text-center rounded-full px-2"; 
                prixQte.appendChild(Critique); 
            }
            carte.append(prixQte);

            const btns = document.createElement("div");
            btns.className ="flex gap-2 mt-4";
            const modify = document.createElement("button");
            modify.className = "btn-modifier flex-1 bg-[#713BD1] text-white rounded-lg py-2 text-sm";
            modify.textContent = "Modifier";
            modify.type = "button";
            modify.dataset.id= plant.id;
            const supprimer = document.createElement("button");
            supprimer.className = "border border-red-300 text-red-600 rounded-lg px-3 py-2 text-sm";
            supprimer.textContent = "Supprimer";  
            supprimer.type = "button";
            supprimer.classList.add("btn-supprimer");
            supprimer.dataset.id = plant.id;
            btns.appendChild(modify);
            btns.appendChild(supprimer);
            carte.appendChild(btns); 
            listPlantes.appendChild(carte); 
    });
}