function gjetttallet() {  
while (gjett != hemmligtall) {
    gjett = Number(prompt ("gjett er et tall mellom 1 og 10"))
    teller++
    sjekkgjett()
}

   document.getElementById("melding").innerHTML = `
    riktig du brukte ${teller} forsøk`;

}


function sjekkgjett() {
    if (gjett > hemmligtall) {
        alert ("for høyt")
    } else if (gjett < hemmligtall) {
        alert ("for lavt")
    }
}

updateView();

/// spørre rebecka om hjelp