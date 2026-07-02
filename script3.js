document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed'); // Affiche un message dans la console lorsque le DOM est entièrement chargé et analysé.

    // Fonctionnalité de la barre latérale
    const sidebar = document.querySelector(".sidebar"); // Sélectionne la barre latérale.
    const toggleBtn = document.getElementById("toggle-btn"); // Sélectionne le bouton de bascule.
    const mainContent = document.querySelector(".main_content"); // Sélectionne le contenu principal.
    const dropdownArrows = document.querySelectorAll(".sidebar .arrow"); // Sélectionne toutes les flèches de menu déroulant.

    // Vérifie si les éléments existent avant d'ajouter des écouteurs d'événements
    if (sidebar && toggleBtn && mainContent) { // Vérifie si la barre latérale, le bouton de bascule et le contenu principal existent.
        // Bascule le collapsible de la barre latérale
        toggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed"); // Bascule la classe "collapsed" de la barre latérale.
            mainContent.classList.toggle("expanded"); // Utilise "expanded" pour basculer la classe du contenu principal.
        });
    } else {
        console.error("Sidebar, toggle button, or main content not found."); // Affiche un message d'erreur si la barre latérale, le bouton de bascule ou le contenu principal n'est pas trouvé.
    }

    // Fonctionnalité des menus déroulants
    dropdownArrows.forEach(arrow => { // Boucle à travers chaque flèche de menu déroulant.
        arrow.addEventListener("click", (e) => { // Ajoute un écouteur d'événements click à chaque flèche.
            const parentLi = e.target.closest("li"); // Sélectionne l'élément li parent de la flèche.
            if (parentLi) {
                parentLi.classList.toggle("open"); // Bascule la classe "open" de l'élément li parent.
            } else {
                console.error("Parent list item not found."); // Affiche un message d'erreur si l'élément li parent n'est pas trouvé.
            }
        });
    });

    // Fonctionnalité du lien Accueil
    const homeLink = document.querySelector(".sidebar ul li a[href='index.html']"); // Sélectionne le lien Accueil dans la barre latérale.
    if (homeLink) {
        homeLink.addEventListener("click", () => { // Ajoute un écouteur d'événements click au lien Accueil.
            window.location.href = "index.html"; // Redirige vers la page d'accueil lors du clic sur le lien.
        });
    } else {
        console.warn("Home link not found."); // Affiche un avertissement si le lien Accueil n'est pas trouvé.
    }
});

