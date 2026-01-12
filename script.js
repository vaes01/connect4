

// evertyghing is inside the mainContainer
let mainContainer = document.createElement("div");
mainContainer.classList.add("mainContainer");
document.body.appendChild(mainContainer);





// create rows and then create cells inside rows

let cellLabel = 1;
let buttonVarGroup = {}

for (let i = 1; i <= 7; i++) {
    let row = document.createElement("div");
    row.classList.add("row")
    mainContainer.appendChild(row);

    for (let j = 1; j <= 7; j++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        row.appendChild(cell);
        cell.id = "cell" + cellLabel;
        
        let btn = document.createElement("button");
        btn.classList.add("btn");
        cell.appendChild(btn);
        btn.id = "btn" + i + "" + j;
        btn.textContent = "btn" + i + "" + j;
        btn.classList.add("fontColorStart");

        // object to store the elements to be called through variables
        buttonVarGroup["btn" + i + "" + j] = btn;


        cellLabel++;
    }
};


// define events for buttons

let groupBtn = document.querySelectorAll(".btn"); 
let currentSymbol = "X"
let win = 0;
let currentButton = "";

let currentRow = [];

for (let i = 0; i <= 7; i++) {
    currentRow.push(7);
};



groupBtn.forEach((element) => {
    element.addEventListener("click", function() {

        currentColumn = Number((element.id)[4]);
        

        // 'if statement' to make sure the symbols don't appeat in the first row
        if (currentRow[currentColumn] > 1) {

            currentButton = buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn];

            currentButton.textContent = currentSymbol;            

            if (currentSymbol === "X") {
                currentButton.classList.remove("oClass");
                currentButton.classList.add("xClass");
                currentSymbol = "O";
            } else {
                currentButton.classList.remove("xClass");
                currentButton.classList.add("oClass");
                currentSymbol = "X";
            };
            
            let winCheck = 1;

            
            // check horizontal game 
            
            
            // check right hand side
            for (let r = 1; r <= (7 - currentColumn); r++) {
                                               
                        if ((buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn]).textContent === (buttonVarGroup["btn" + currentRow[currentColumn] + "" + (currentColumn + r)]).textContent) {
                            winCheck++;
                        } else {
                            break;
                        };
                };


            // check left hand side
            
            for (let l = 1; l <= (currentColumn - 1); l++) {
                                          
                    if ((buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn]).textContent === (buttonVarGroup["btn" + currentRow[currentColumn] + "" + (currentColumn - l)]).textContent) {
                        winCheck++;
                    } else {
                        break;
                    };
            }; 


            // check down

            if (winCheck < 4) {
                winCheck = 1;

                for (let d = 1; d <= (7 - currentRow[currentColumn]); d++) {
                
                    if ((buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn]).textContent === (buttonVarGroup["btn" + (currentRow[currentColumn] + d) + "" + (currentColumn)]).textContent) {
                            winCheck++;
                        } else {
                            break;
                        };
                };
            };


            // check right diagonal
            
            if (winCheck < 4) {
                winCheck = 1;

                for (let rdUp = 1; (rdUp <= currentRow[currentColumn] - 2) && (rdUp <= 7 - currentColumn); rdUp++) {
                
                    if ((buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn]).textContent === (buttonVarGroup["btn" + (currentRow[currentColumn] - rdUp) + "" + (currentColumn + rdUp)]).textContent) {
                            winCheck++;
                        } else {
                            break;
                        };
                };


                for (let rdDown = 1; (rdDown <= 7 - currentRow[currentColumn]) && (rdDown <= currentColumn -1); rdDown++) {
                
                    if ((buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn]).textContent === (buttonVarGroup["btn" + (currentRow[currentColumn] + rdDown) + "" + (currentColumn - rdDown)]).textContent) {
                            winCheck++;
                        } else {
                            break;
                        };
                };

            };


            // check left diagonal


            if (winCheck < 4) {
                winCheck = 1;

                for (let ldUp = 1; (ldUp <= currentRow[currentColumn] - 2) && (ldUp <= currentColumn - 1); ldUp++) {
                
                    if ((buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn]).textContent === (buttonVarGroup["btn" + (currentRow[currentColumn] - ldUp) + "" + (currentColumn - ldUp)]).textContent) {
                            winCheck++;
                        } else {
                            break;
                        };
                };


                for (let ldDown = 1; (ldDown <= 7 - currentRow[currentColumn]) && (ldDown <= 7 - currentColumn); ldDown++) {
                
                    if ((buttonVarGroup["btn" + currentRow[currentColumn] + "" + currentColumn]).textContent === (buttonVarGroup["btn" + (currentRow[currentColumn] + ldDown) + "" + (currentColumn + ldDown)]).textContent) {
                            winCheck++;
                        } else {
                            break;
                        };
                };

            };



            currentRow[currentColumn] = currentRow[currentColumn] - 1;



            if (winCheck >= 4) {
                setTimeout(function() {
                    alert(currentButton.textContent + " ganhou!");
                    
                    
                    for (let i = 1; i <= 7; i++) {
                        for (let j = 1; j <= 7; j++) {              
                            let btnStart = buttonVarGroup["btn" + i + "" + j];
                            
                            btnStart.textContent = "btn" + i + "" + j;

                            btnStart.classList.remove("oClass");
                            btnStart.classList.remove("xClass");
                            btnStart.classList.add("fontColorStart");



                        };
                    };

                    win = 0;
                }, 10);

                window.location.reload();

            };


            let count = 0;

            for (let i = 2; i <= 7; i++) {
                
                
                for (let j = 1; j <= 7; j++) {              
                    let btnStart = buttonVarGroup["btn" + i + "" + j];
                        
                    if (btnStart.textContent === "X" || btnStart.textContent === "O") {
                        count++;
                    };
                };


                if (count >= 42) {
                    setTimeout(function() {
                    alert("Deu empate!");
                    
                    
                    for (let i = 1; i <= 7; i++) {
                        for (let j = 1; j <= 7; j++) {              
                            let btnStart = buttonVarGroup["btn" + i + "" + j];
                            
                            btnStart.textContent = "btn" + i + "" + j;

                            btnStart.classList.remove("oClass");
                            btnStart.classList.remove("xClass");
                            btnStart.classList.add("fontColorStart");



                        };
                    };

                    win = 0;
                }, 10);

                window.location.reload();
                
                
                
                };


                    
                };

        };
    });
});



let footer = document.createElement("div");
footer.classList.add("footer");
mainContainer.appendChild(footer);

let link = document.createElement("a");
link.classList.add("link");
link.setAttribute("href", "https://github.com/vaes01");
link.setAttribute("target", "_blank");

let githubLogo = document.createElement("img");
githubLogo.src = "github-logo.png";
githubLogo.height = 28;
link.appendChild(githubLogo);

let copyright = document.createElement("p");
copyright.classList.add("copyright");
footer.appendChild(copyright);
copyright.textContent = "© " + " " + (new Date().getFullYear()) + " vaes01";

footer.appendChild(link);
