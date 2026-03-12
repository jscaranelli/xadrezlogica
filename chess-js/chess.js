const pieces = {
r:"♜",
n:"♞",
b:"♝",
q:"♛",
k:"♚",
p:"♟",
R:"♖",
N:"♘",
B:"♗",
Q:"♕",
K:"♔",
P:"♙"
};

let board = [
["r","n","b","q","k","b","n","r"],
["p","p","p","p","p","p","p","p"],
["","","","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["","","","","","","",""],
["P","P","P","P","P","P","P","P"],
["R","N","B","Q","K","B","N","R"]
];

let selected = null;

function getPiece(row,col){
return board[row][col];
}

function movePiece(from,to){

let piece = board[from.r][from.c];

board[to.r][to.c] = piece;
board[from.r][from.c] = "";

saveMove({
from,
to,
piece
});

renderBoard();
}