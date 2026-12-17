
const mode = document.getElementById("mode");

mode.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (mode.textContent === "Mode sombre") {
        mode.textContent = "Mode clair";
    } else {
        mode.textContent = "Mode sombre";
    }

});


const formulaire = document.getElementById("formulaire");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const resultat = document.getElementById("resultat");

    if (nom.trim() === "" || email.trim() === "" || message.trim() === "") {

        resultat.textContent = "Veuillez remplir tous les champs.";

    } else {

        resultat.textContent = "Merci " + nom + " !";

    }

});
