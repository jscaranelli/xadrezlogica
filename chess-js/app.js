const boardElement = document.getElementById("board");

function renderBoard(){

boardElement.innerHTML = "";

for(let r=0;r<8;r++){
for(let c=0;c<8;c++){

let square = document.createElement("div");

square.classList.add("square");

if((r+c)%2===0){
square.classList.add("white");
}else{
square.classList.add("black");
}

let piece = board[r][c];

if(piece){
square.innerText = pieces[piece];
}

square.onclick = ()=>handleClick(r,c);

boardElement.appendChild(square);

}
}

}

function handleClick(r,c){

if(selected==null){

if(board[r][c]!=""){
selected = {r,c};
}

}else{

movePiece(selected,{r,c});
selected=null;

}

}

function resetGame(){

clearMoves();
location.reload();

}

renderBoard();