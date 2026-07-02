document.addEventListener('DOMContentLoaded', () => {
    // Récupère le formulaire de commentaire par son identifiant
    const commentForm = document.getElementById('comment-form');
    // Récupère la liste des commentaires par son identifiant
    const commentsList = document.getElementById('comments-list');

    // Charger les commentaires depuis le serveur lorsque la page est chargée
    loadComments();

    // Gérer la soumission du formulaire
    commentForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche le rechargement de la page à la soumission du formulaire
        const email = document.getElementById('email').value; // Récupère la valeur de l'email
        const comment = document.getElementById('comment').value; // Récupère la valeur du commentaire

        if (validateEmail(email)) { // Valide l'email
            document.getElementById("email").value = ""; // Réinitialise le champ email
            document.getElementById("comment").value = ""; // Réinitialise le champ commentaire
            // Soumet le commentaire au serveur
            submitComment(email, comment);
        } else {
            alert('Veuillez saisir une adresse email valide.'); // Alerte en cas d'email non valide
        }
    });

    // Fonction pour valider l'adresse email
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // Expression régulière pour valider l'email
        return re.test(String(email).toLowerCase()); // Vérifie l'email et retourne true ou false
    }

    // Fonction pour charger les commentaires depuis la base de données
    function loadComments() {
        fetch('load_comments.php') // Fait une requête pour charger les commentaires
            .then(response => response.json()) // Convertit la réponse en JSON
            .then(data => {
                commentsList.innerHTML = ''; // Vide la liste des commentaires
                data.forEach(comment => { // Parcourt chaque commentaire
                    const commentElement = document.createElement('div'); // Crée un nouvel élément div pour le commentaire
                    commentElement.classList.add('comment'); // Ajoute la classe 'comment' à l'élément
                    commentElement.innerHTML = `
                        <p><strong>Email:</strong> ${comment.email}</p>
                        <p><strong>Commentaire:</strong> ${comment.comment}</p>`; // Définit le contenu HTML du commentaire
                    commentsList.appendChild(commentElement); // Ajoute le commentaire à la liste
                });
            })
            .catch(error => console.error('Error:', error)); // Affiche une erreur en cas d'échec de la requête
    }

    // Fonction pour soumettre un commentaire au serveur
    function submitComment(email, comment) {
        fetch('submit_comment.php', {
            method: 'POST', // Méthode HTTP POST
            headers: {
                'Content-Type': 'application/json' // Type de contenu JSON
            },
            body: JSON.stringify({ email: email, comment: comment }) // Corps de la requête en JSON
        })
        .then(response => response.json()) // Convertit la réponse en JSON
        .then(data => {
            if (data.success) { // Si la soumission est réussie
                loadComments(); // Recharge les commentaires
                commentForm.reset(); // Réinitialise le formulaire
            } else {
                alert('Erreur lors de l\'envoi du commentaire: ' + data.error); // Alerte en cas d'erreur
            }
        })
        .catch(error => console.error('Error submitting comment:', error)); // Affiche une erreur en cas d'échec de la soumission
    }

    // Fonctionnalité de basculement du bouton pour afficher et masquer le texte
    const buttons = document.querySelectorAll('.toggle-button'); // Récupère tous les boutons de basculement
    buttons.forEach(button => {
        button.addEventListener('click', function() { // Ajoute un écouteur d'événement de clic à chaque bouton
            const hiddenText = this.previousElementSibling; // Récupère l'élément de texte caché précédent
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

	
