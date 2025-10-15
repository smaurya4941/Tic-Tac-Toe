let cell = document.querySelectorAll(".cell");
let reset = document.querySelector("#reset");
let newBtn=document.querySelector("#new-game")
let msgContainer=document.querySelector(".msgContainer");
let msg=document.querySelector("#msg");
// let msg=document.querySelector(".msg-container");

let winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function hello() {
  console.log("Hello Sachin");
}
// cell.forEach(element => {
//     element.addEventListener("click",hello);
// });
let track = true; //player O
let count=0;


for (let i = 0; i < cell.length; i++) {
  cell[i].addEventListener("click", text);
  
}

//function for filling O or X for both player
function text() {
  if (track == true) {
    //player O
    this.innerHTML = "O";
    
    track = false;
    checkWinner();
    if(checkWinner==true)rst();
  }
  else {
    this.innerHTML = "X"; //Player X
    track = true;
    checkWinner();
    // if(checkWinner==true)rst(); s
  }
  count++;
  this.disabled = true; //disabling the clicked button
  

  let isWinner = checkWinner();

  if (count === 9 && !isWinner) {
    drawMatch();
  }
  
}

///function to check Winner
function checkWinner() {
    for (let pattern of winningPatterns) {
    //pattern are::[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]

    let position1 = cell[pattern[0]].textContent;
    let position2 = cell[pattern[1]].textContent;
    let position3 = cell[pattern[2]].textContent;
    // console.log(position1,position2,position3);
    if (position1 != "" && position2 != "" && position3 != "") {
        if (position1 == position2 && position2 == position3) {
        // console.log("Winner",position1);
        // rst();
        showWinner(position1);
        

        }
    }
    
    
    }
}


//function to reset game
function rst(){
  track=true;
  enabledCells();
  msgContainer.classList.add("hide");
    
}

//show winner function
function showWinner(winner){
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disabledCells();

};


//function to disabled all cells when winner is found
function disabledCells(){
  for(let box of cell){
    box.disabled=true;
  }
}


//function to enabled all cells when new game or game is reset
function enabledCells(){
  for(let box of cell){
    box.disabled=false;
    box.innerText="";//removing all filled value when value is reset
  }
  }

//resetting game by clicking on new game button
newBtn.addEventListener("click",rst);
reset.addEventListener("click",rst);



//draw condition
function drawMatch(count){
  if(count===9){
    console.log("Hello")
    msg.innerText = `OOPs, Match draw!!!`;
  msgContainer.classList.remove("hide");
  }
}