
let scoreJoueur = 0;
let scoreOrdinateur = 0;
let manche = 0;

const choix = ["Pierre", "Feuille", "Ciseaux"];

const scoreJ = document.getElementById("scoreJoueur");
const scoreO = document.getElementById("scoreOrdinateur");

const resultat = document.getElementById("resultat");
const details = document.getElementById("details");
const historique = document.getElementById("historique");


function jouer(joueur) {

    if (manche >= 5) {
        return;
    }

    let ordinateur = choix[Math.floor(Math.random() * 3)];

    manche++;

    let message;

    if (joueur === ordinateur) {

        message = "Égalité !";

    } else if (

        (joueur === "Pierre" && ordinateur === "Ciseaux") ||
        (joueur === "Feuille" && ordinateur === "Pierre") ||
        (joueur === "Ciseaux" && ordinateur === "Feuille")

    ) {

        scoreJoueur++;
        message = "Vous avez gagné !";

    } else {

        scoreOrdinateur++;
        message = "L'ordinateur a gagné !";

    }

    scoreJ.textContent = scoreJoueur;
    scoreO.textContent = scoreOrdinateur;

    resultat.textContent = message;

    details.textContent =
        "Vous : " + joueur + " / Ordinateur : " + ordinateur;

    const li = document.createElement("li");

    li.textContent =
        "Manche " + manche + " : " + joueur +
        " - " + ordinateur + " : " + message;

    historique.appendChild(li);

    if (manche === 5) {

        if (scoreJoueur > scoreOrdinateur) {
            resultat.textContent = "Bravo ! Vous avez gagné la partie.";
        } else if (scoreJoueur < scoreOrdinateur) {
            resultat.textContent = "L'ordinateur a gagné la partie.";
        } else {
            resultat.textContent = "Égalité dans la partie.";
        }

        document.getElementById("manche").textContent =
            "Partie terminée";

    } else {

        document.getElementById("manche").textContent =
            "Manche " + (manche + 1) + " / 5";

    }

}


document.getElementById("pierre").addEventListener("click", function() {
    jouer("Pierre");
});

document.getElementById("feuille").addEventListener("click", function() {
    jouer("Feuille");
});

document.getElementById("ciseaux").addEventListener("click", function() {
    jouer("Ciseaux");
});


document.getElementById("rejouer").addEventListener("click", function() {

    scoreJoueur = 0;
    scoreOrdinateur = 0;
    manche = 0;

    scoreJ.textContent = 0;
    scoreO.textContent = 0;

    resultat.textContent = "À vous de jouer !";
    details.textContent = "Choisissez votre coup.";

    document.getElementById("manche").textContent =
        "Manche 1 / 5";

    historique.innerHTML = "";

});
