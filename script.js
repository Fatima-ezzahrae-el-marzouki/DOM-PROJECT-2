// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    // Sélectionner les éléments du DOM
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    
    // Fonction pour générer une couleur hexadécimale aléatoire
    function getRandomColor() {
        // Générer un nombre aléatoire entre 0 et 16777215 (0xFFFFFF en hexadécimal)
        const randomColor = Math.floor(Math.random() * 16777215);
        // Convertir en hexadécimal et ajouter le préfixe #
        return '#' + randomColor.toString(16).padStart(6, '0');
    }
    
    // Ajouter un écouteur d'événement au bouton
    changeColorBtn.addEventListener('click', function() {
        // Générer une nouvelle couleur aléatoire
        const newColor = getRandomColor();
        // Appliquer la nouvelle couleur à la boîte
        colorBox.style.backgroundColor = newColor;
        
        // Optionnel : afficher la couleur dans la console pour le débogage
        console.log('Nouvelle couleur appliquée:', newColor);
    });
    
    // Optionnel : afficher la couleur initiale dans la console
    console.log('Application Color Changer initialisée');
});

