const artistas = ["Inês Brasil", "Gretchen", "Andressa Urach", "Valesca Popozuda", "Mc Mirella", "Anitta", "Pabllo Vittar", "Ludmilla", "Lexa", "Jojo Toddynho"];

for (let i = 0; i < artistas.length; i++){
    document.getElementById ("lista1").innerHTML += "<li>" + artistas [i] + "</li>";
}

let i = 0;
while (i < artistas.length) {
    document.getElementById("lista2").innerHTML += "<li>" + artistas[i] + "</li>"
    i++;
}
let j = 0;
do {
    document.getElementById("lista3").innerHTML += "<li>" + artistas[j] + "</li>";
    j++;
} while (j < artistas.length);

artistas.forEach(function (artista) { 
    document.getElementById("lista4").innerHTML += "<li>" + artista + "</li>";
});

