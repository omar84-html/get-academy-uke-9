
  
function updateView() {
        app.innerHTML = `
        <h1>Handleliste med array</h1>
        <ul id ="liste"></ul>
        <button onclick="leggtilvarer()">legg til varer</button>


        `,
        visVarer()
     

     }
 