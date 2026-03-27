function lagknapper(){
    for (let i = 1; i < 4; i++) {
    document.getElementById("knapper").innerHTML +=
    `<button onclick="knapperklikk(this)">knapp ${i}</button>`
    }
}



function knapperklikk(element) {
      if (element.innerHTML === "Knapp 1") {
        melding = "Du trykket på Knapp 1"
    } else if (element.innerHTML === "Knapp 2") {
        melding = "Du trykket på Knapp 2"
    } else if (element.innerHTML === "Knapp 3") {
        melding = "Du trykket på Knapp 3"
    }
     updateView()
      lagknapper()
}
updateView()
lagknapper()

/// spørre rebecka om hjelp