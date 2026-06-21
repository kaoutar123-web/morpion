

const app = document.querySelector("#app");

let board = [];
let jeuActif = false;

app.innerHTML = `
  <h1>Morpion</h1>

  <p id="message">Clique sur "Commencer"</p>

  <div id="jeu"></div>

  <div class="controls">
    <button id="start">Commencer</button>
    <button id="restart">Recommencer</button>
  </div>
`;



function creerBoard() {
  return [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
  ];
}

function startGame() {
  board = creerBoard();
  jeuActif = true;

  document.querySelector("#message").textContent =
    "À toi de jouer (X)";

  renderBoard();
}



function renderBoard() {
  const jeu = document.querySelector("#jeu");

  let html = `<div class="grid">`;

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      html += `
        <div class="cell" data-r="${r}" data-c="${c}">
          ${board[r][c]}
        </div>
      `;
    }
  }

  html += `</div>`;

  jeu.innerHTML = html;

  document.querySelectorAll(".cell").forEach((cell) => {
    cell.addEventListener("click", playPlayer);
  });
}



function playPlayer(e) {
  if (!jeuActif) return;

  const r = e.target.dataset.r;
  const c = e.target.dataset.c;

  if (board[r][c] !== "") return;

  board[r][c] = "X";
  renderBoard();

  if (checkWin("X")) {
    endGame("Tu as gagné !");
    return;
  }

  if (isDraw()) {
    endGame("Match nul !");
    return;
  }

  setTimeout(playAI, 300);
}



function playAI() {
  if (!jeuActif) return;

  let empty = [];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      if (board[r][c] === "") {
        empty.push({ r, c });
      }
    }
  }

  if (empty.length === 0) return;

  const move = empty[Math.floor(Math.random() * empty.length)];

  board[move.r][move.c] = "O";

  renderBoard();

  if (checkWin("O")) {
    endGame("L'IA a gagné !");
    return;
  }

  if (isDraw()) {
    endGame("Match nul !");
  }
}

/* ------------------ WIN CHECK ------------------ */

function checkWin(player) {
  const winPatterns = [
    // lignes
    [[0,0],[0,1],[0,2]],
    [[1,0],[1,1],[1,2]],
    [[2,0],[2,1],[2,2]],

    // colonnes
    [[0,0],[1,0],[2,0]],
    [[0,1],[1,1],[2,1]],
    [[0,2],[1,2],[2,2]],

    // diagonales
    [[0,0],[1,1],[2,2]],
    [[0,2],[1,1],[2,0]],
  ];

  return winPatterns.some(pattern =>
    pattern.every(([r,c]) => board[r][c] === player)
  );
}

/* ------------------ DRAW ------------------ */

function isDraw() {
  return board.flat().every(cell => cell !== "");
}

/* ------------------ END ------------------ */

function endGame(msg) {
  jeuActif = false;
  document.querySelector("#message").textContent = msg;
}



document.querySelector("#start").addEventListener("click", startGame);
document.querySelector("#restart").addEventListener("click", startGame);

  