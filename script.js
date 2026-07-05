const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const human = "X";
const ai = "O";

const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", playerMove);
});

restartBtn.addEventListener("click", restartGame);

function playerMove() {
    const index = this.dataset.index;

    if (board[index] !== "" || !gameActive) return;

    makeMove(index, human);

    if (gameActive) {
        setTimeout(aiMove, 500);
    }
}

function aiMove() {

    let emptyCells = [];

    board.forEach((cell, index) => {
        if (cell === "") emptyCells.push(index);
    });

    if (emptyCells.length === 0) return;

    const randomIndex =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

    makeMove(randomIndex, ai);
}

function makeMove(index, player) {

    board[index] = player;
    cells[index].textContent = player;

    checkWinner(player);

    if (gameActive) {
        statusText.textContent =
            player === human
                ? "Computer's Turn..."
                : "Your Turn";
    }
}

function checkWinner(player) {

    for (let combo of winningCombinations) {

        const [a,b,c] = combo;

        if (
            board[a] === player &&
            board[b] === player &&
            board[c] === player
        ) {

            cells[a].style.background = "#90EE90";
            cells[b].style.background = "#90EE90";
            cells[c].style.background = "#90EE90";

            statusText.textContent =
                player === human
                    ? "🎉 You Win!"
                    : "🤖 Computer Wins!";

            gameActive = false;
            return;
        }
    }

    if (!board.includes("")) {
        statusText.textContent = "🤝 Draw!";
        gameActive = false;
    }
}

function restartGame() {

    board = ["","","","","","","","",""];
    gameActive = true;

    statusText.textContent = "Your Turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.style.background = "white";
    });
}