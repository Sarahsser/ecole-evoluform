document.addEventListener('DOMContentLoaded', function() {
    // Affiche un message dans la console lorsque le DOM est complètement chargé et analysé
    console.log('DOM fully loaded and parsed');
  
    function fillPromotions() {
        // Sélectionne l'élément de conteneur des promotions dans la barre de navigation
        const promotionsContainer = document.querySelector('.navbar');
        if (!promotionsContainer) {
            // Affiche une erreur dans la console si le conteneur de promotions n'est pas trouvé
            console.error('Promotions container not found');
            return;
        }
  
        // Modèle pour une promotion unique
        const promotionTemplate = '<div class="scroll-container"><div class="promotion">50% OFF! 50% OFF! 50% OFF!</div></div>';
        
        // Efface les promotions existantes
        promotionsContainer.innerHTML = ''; 
        
        // Calcule le nombre de promotions nécessaires pour remplir le conteneur
        const containerHeight = promotionsContainer.clientHeight; // Hauteur du conteneur
        const samplePromotion = document.createElement('div'); // Crée un élément div temporaire pour la promotion
        samplePromotion.classList.add('scroll-container'); // Ajoute la classe 'scroll-container' à l'élément temporaire
        samplePromotion.innerHTML = '<div class="promotion">50% OFF! 50% OFF! 50% OFF!</div>'; // Définit le contenu HTML de l'élément temporaire
        promotionsContainer.appendChild(samplePromotion); // Ajoute l'élément temporaire au conteneur de promotions
        const promotionHeight = samplePromotion.clientHeight; // Obtient la hauteur de l'élément temporaire
        promotionsContainer.removeChild(samplePromotion); // Supprime l'élément temporaire du conteneur
  
        // Affiche les hauteurs du conteneur et de la promotion dans la console
        console.log(`Container height: ${containerHeight}, Promotion height: ${promotionHeight}`);
        
        // Calcule le nombre de promotions nécessaires pour remplir le conteneur
        const numberOfPromotions = Math.ceil(containerHeight / promotionHeight);
        console.log(`Number of promotions needed: ${numberOfPromotions}`);
  
        // Ajoute les promotions nécessaires pour remplir le conteneur
        for (let i = 0; i < numberOfPromotions; i++) {
            promotionsContainer.innerHTML += promotionTemplate;
        }
    }
  
    fillPromotions(); // Appelle la fonction pour remplir les promotions
    window.addEventListener('resize', fillPromotions); // Re-remplit les promotions lors du redimensionnement de la fenêtre
  });
  
  document.addEventListener('DOMContentLoaded', function() {
    // Sélectionne tous les boutons de basculement
    const buttons = document.querySelectorAll('.toggle-button');
  
    // Ajoute un écouteur d'événement de clic à chaque bouton de basculement
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Récupère l'élément de texte caché précédent
            const hiddenText = this.previousElementSibling;
            if (hiddenText.style.display === 'block') { // Si le texte caché est affiché
                hiddenText.style.display = 'none'; // Masque le texte
                this.textContent = 'En savoir plus'; // Change le texte du bouton
            } else {
                hiddenText.style.display = 'block'; // Affiche le texte
                this.textContent = 'Voir moins'; // Change le texte du bouton
            }
        });
    });
  });
  
	
