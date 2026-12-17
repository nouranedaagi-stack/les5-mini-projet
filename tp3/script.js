
let taches = [];
let filtreActuel = "toutes";

const formulaire = document.getElementById("formulaire");
const champ = document.getElementById("tache");
const liste = document.getElementById("liste");

function afficherTaches() {

    liste.innerHTML = "";

    let resultat = taches;

    if (filtreActuel === "actives") {
        resultat = taches.filter(function(t) {
            return t.terminee === false;
        });
    }

    if (filtreActuel === "terminees") {
        resultat = taches.filter(function(t) {
            return t.terminee === true;
        });
    }

    resultat.forEach(function(tache) {

        const li = document.createElement("li");
        const texte = document.createElement("span");

        texte.textContent = tache.nom;

        if (tache.terminee === true) {
            texte.classList.add("terminee");
        }

        const terminer = document.createElement("button");
        terminer.textContent = "Terminer";

        terminer.addEventListener("click", function() {
            tache.terminee = true;
            afficherTaches();
        });

        const supprimer = document.createElement("button");
        supprimer.textContent = "Supprimer";
        supprimer.classList.add("supprimer");

        supprimer.addEventListener("click", function() {
            taches = taches.filter(function(t) {
                return t !== tache;
            });

            afficherTaches();
        });

        li.appendChild(texte);
        li.appendChild(terminer);
        li.appendChild(supprimer);

        liste.appendChild(li);

    });

    let reste = taches.filter(function(t) {
        return t.terminee === false;
    }).length;

    document.getElementById("nombre").textContent =
        reste + " tâche(s) restante(s)";
}


formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    if (champ.value.trim() !== "") {

        taches.push({
            nom: champ.value,
            terminee: false
        });

        champ.value = "";

        afficherTaches();
    }

});


document.getElementById("toutes").addEventListener("click", function() {
    filtreActuel = "toutes";
    afficherTaches();
});

document.getElementById("actives").addEventListener("click", function() {
    filtreActuel = "actives";
    afficherTaches();
});

document.getElementById("terminees").addEventListener("click", function() {
    filtreActuel = "terminees";
    afficherTaches();
});

afficherTaches();

