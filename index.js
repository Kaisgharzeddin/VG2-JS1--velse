let navn = "Kais"
let passord = "12345"



document.getElementById("submit").addEventListener("click", function() {
    inputnavn = document.getElementById("bruker").value;
    inputpass = document.getElementById("passord").value;
    if (inputnavn === navn && inputpass === passord) {
    alert("Du er innlogget");
}else {
    alert("Bruker eller passord er feil");
}
})

document.getElementById("submit2").addEventListener("click", function() {
    tall1 = Number(document.getElementById("tall1").value);
    tall2 = Number(document.getElementById("tall2").value);
    tall3 = Number(document.getElementById("tall3").value);
    svar1 = (tall1 + tall2 + tall3)/3
    document.getElementById("svar2").innerHTML = `Gjennomsnittet av de 3 tallene som er skrevet inn er ${svar1}`
})

document.getElementById("f1").addEventListener("click", function() {
    celsius = Number(document.getElementById("grader").value);
    resfahren = celsius * 9/5 + 32;
    document.getElementById("resultatgrader").innerHTML = `${celsius} celsius er ${resfahren} farenheit`
})

document.getElementById("c1").addEventListener("click", function() {
    fahren = Number(document.getElementById("grader").value);
    rescelsius = (fahren - 32) * 5/9;
    document.getElementById("resultatgrader").innerHTML = `${fahren} fahrenheit er ${rescelsius} celsius`
})

document.getElementById("tiltallbut").addEventListener("click", function() {
    tiltall1 = Number(document.getElementById("tiltall").value);
    for (let  i= 1; i < tiltall1; i++) {
        regnehjelp = i+i
        tiltallregn = tiltall1 + i
        restilltallregn = tiltallregn + regnehjelp
    }
    document.getElementById("tiltallres").innerHTML = `Resultatet av alle tall fra 1 til ${tiltall1} er ${restilltallregn}`
})

document.getElementById("karakterbut").addEventListener("click", function() {
    karakter = Number(document.getElementById("karakter").value);
    if (karakter <= 30) {
    document.getElementById("karakterres").innerHTML = `med poengsum ${karakter} er karakteren din 1`
}else if (karakter >= 31  && karakter <= 45) {
    document.getElementById("karakterres").innerHTML = `med poengsum ${karakter} er karakteren din 2`
}else if (karakter >= 46 && karakter <= 60) {
    document.getElementById("karakterres").innerHTML = `med poengsum ${karakter} er karakteren din 3`
}else if (karakter >= 61 && karakter <= 75) {
    document.getElementById("karakterres").innerHTML = `med poengsum ${karakter} er karakteren din 4`
}else if (karakter >= 76 && karakter <= 90) {
    document.getElementById("karakterres").innerHTML = `med poengsum ${karakter} er karakteren din 5`
}else {
    document.getElementById("karakterres").innerHTML = `med poengsum ${karakter} er karakteren din 6`
}

})

document.getElementById("oppg6").addEventListener("click", function() {
    for (let i = 0; i < 5; i++) {
        console.log("*".repeat(i));
        if (i == 5) {
            for (let i = 5; i < 0; i--) {
            console.log("*".repeat(i));
        }
        }
    }
})












