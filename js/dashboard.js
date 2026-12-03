export function mettreAJourDashboard(plantes){
    const totalReferences = document.getElementById("total-references");
    const totalQuantity = document.getElementById("total-quantity");
    const totalValue = document.getElementById("total-value");

    const nombreReferences = plantes.length;
    const quantiteTotale = plantes.reduce(function(total, plante){
        return total + plante.quantity;
    },0);
    const valeurTotale = plantes.reduce(function ( total, plante){
        return total + (plante.quantity * plante.price);
    },0)
    totalReferences.textContent = nombreReferences;
    totalQuantity.textContent = quantiteTotale;
    totalValue.textContent = valeurTotale + " DH";
}