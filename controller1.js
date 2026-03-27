

function  listemedtall() {
   for(let i = 1; i < 10; i++) {
    if (i % 2== 0) {
         document.getElementById("tallListe").innerHTML += `<li>${i} er partall</li>`
    }else {
        document.getElementById("tallListe").innerHTML += `<li>${i} er oddetall</li>`
    } 
   }
 }
 updateview();
 

  