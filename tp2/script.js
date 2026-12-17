
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function() {
    menu.classList.toggle("open");
});


const formulaire = document.getElementById("reservationForm");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const date = document.getElementById("date").value;
    const personnes = Number(document.getElementById("personnes").value);
     const resultat = document.getElementById("resultat");

    if (nom.trim() === "" || date === "" || personnes < 1) {

        resultat.textContent = "Veuillez remplir correctement les champs.";

    } else {

        resultat.textContent = "Merci " + nom + " ! Réservation enregistrée.";

    }

});
