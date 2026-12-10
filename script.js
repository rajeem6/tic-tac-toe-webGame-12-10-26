const boardSquare = document.querySelectorAll(".board__square");
const heading = document.querySelector("h1");
const restart = document.querySelector(".restart");
let player = "O";
let gameActive = true;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

for (let i = 0; i < boardSquare.length; ++i) {
  boardSquare[i].addEventListener("click", (event) => {
    if (!gameActive) {
      return;
    }
    if (event.target.textContent) {
      return;
    }
    event.target.textContent = player;
    let copy = player;
    player = player === "X" ? "O" : "X";
    heading.innerHTML = `${player}'s turn`;
    for (let i = 0; i < winningCombinations.length; ++i) {
      const [a, b, c] = winningCombinations[i];
      if (
        boardSquare[a].textContent &&
        boardSquare[a].textContent === boardSquare[b].textContent &&
        boardSquare[b].textContent === boardSquare[c].textContent
      ) {
        console.log(copy, "won");
        heading.innerHTML = `${copy} WON!`;
        gameActive = false;
      }
    }
  });
}

restart.addEventListener("click", (event) => {
  player = "O";
  gameActive = true;
  heading.innerHTML = `O's turn`;
  for (let i = 0; i < boardSquare.length; ++i) {
    boardSquare[i].textContent = "";
  }
});
