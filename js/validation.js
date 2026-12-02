export function validerNom(nom){
    const nomNettoye = nom.trim(); 
    const regexNom = /^[\p{L}\s'-]+$/u;
    if(nomNettoye === "" || !regexNom.test(nomNettoye)){
        return false;
    }
    return true;
} 
export function validerPrix(prix){
    const normaliserPrix = Number(prix);
    const regexPrix = /^\d+(\.\d+)?$/;
    if(!normaliserPrix || !regexPrix.test(prix) ||normaliserPrix <= 0 ){
        return false;
    }
    return true;
}
export function validerQuantite(Quantite){
    const regexQuantite = /^\d+$/;
    if(!regexQuantite.test(Quantite)){
        return false;
    }
    return true;
}
export function validerCategorie(category){
    const categorieNettoyee = category.trim();
    if(categorieNettoyee === ""){
        return false;
    }
    return true;  
}
export function validerExposition(exposition){
    const expositionNettoyee = exposition.trim();
    if(expositionNettoyee === ""){
        return false;
    }
    return true;
}
export function validerImage(image) {
    const imageNettoyee = image.trim();
    // L'image est optionnelle
    if (imageNettoyee === "") {
        return true;
    }
    try {
        const url = new URL(imageNettoyee);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch (error) {
        return false;
    }
}
