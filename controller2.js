

function visVarer() {
    for (let i =0; i < varer.length; i++) {
        document.getElementById("liste").innerHTML +=
         `<li onclick="farge(this)">${varer[i]}</li>`;
        
    }
     }

    function farge(element){
      if (element.innerHTML === "melk") {
        element.style.color = "red"
      } else if (element.innerHTML === "brød"){
        element.style.color = "blue"
      } 
         

    }

    function leggtilvarer() {
        varer.push("juice")
       document.getElementById("liste").innerHTML= ""
       visVarer()
        
    }


updateView();




