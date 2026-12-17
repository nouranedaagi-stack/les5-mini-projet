
const unites = {

    longueur: {
        "Mètre": 1,
        "Kilomètre": 1000,
        "Centimètre": 0.01
    },

    masse: {
        "Kilogramme": 1,
        "Gramme": 0.001,
        "Tonne": 1000
    },

    temperature: {
        "Celsius": 1,
        "Fahrenheit": 2,
        "Kelvin": 3
    }

};

const categorie = document.getElementById("categorie");
const depart = document.getElementById("depart");
const arrivee = document.getElementById("arrivee");


function afficherUnites() {

    depart.innerHTML = "";
    arrivee.innerHTML = "";

    for (let unite in unites[categorie.value]) {

        depart.innerHTML += "<option>" + unite + "</option>";
        arrivee.innerHTML += "<option>" + unite + "</option>";

    }

    arrivee.selectedIndex = 1;

}


categorie.addEventListener("change", afficherUnites);


document.getElementById("inverse").addEventListener("click", function() {

    let ancien = depart.value;

    depart.value = arrivee.value;
    arrivee.value = ancien;

});


function convertirTemperature(valeur, de, vers) {

    let celsius = valeur;

    if (de === "Fahrenheit") {
        celsius = (valeur - 32) * 5 / 9;
    }

    if (de === "Kelvin") {
        celsius = valeur - 273.15;
    }

    if (vers === "Fahrenheit") {
        return celsius * 9 / 5 + 32;
    }

    if (vers === "Kelvin") {
        return celsius + 273.15;
    }

    return celsius;

}


document.getElementById("convertir").addEventListener("click", function() {

    const valeur = document.getElementById("valeur").value;
    const erreur = document.getElementById("erreur");

    if (valeur.trim() === "") {

        erreur.textContent = "Veuillez saisir une valeur.";
        return;

    }

    let nombre = Number(valeur);
    let resultat;

    if (categorie.value === "temperature") {

        resultat = convertirTemperature(
            nombre, depart.value, arrivee.value
        );

    } else {

        resultat = nombre *
        unites[categorie.value][depart.value] /
        unites[categorie.value][arrivee.value];

    }

    document.getElementById("resultat").textContent =
        resultat.toFixed(2) + " " + arrivee.value;

    erreur.textContent = "";

});


afficherUnites();
