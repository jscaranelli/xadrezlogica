const STORAGE_KEY = "chess_moves";

function saveMove(move){
let moves = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
moves.push(move);
localStorage.setItem(STORAGE_KEY, JSON.stringify(moves));
}

function loadMoves(){
return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function clearMoves(){
localStorage.removeItem(STORAGE_KEY);
}