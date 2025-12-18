console.log("Hello World");

// scores globales
let humanScore = 0;
let computerScore = 0;

// referencias al DOM
const resultsDiv = document.getElementById("results");
const scoreDiv = document.getElementById("score");

// elección de la computadora
function getComputerChoice() {
  const randomNumber = Math.random();

  if (randomNumber < 0.33) {
    return "piedra";
  } else if (randomNumber < 0.66) {
    return "papel";
  } else {
    return "tijeras";
  }
}

// jugar una ronda
function playRound(humanChoice) {
  const computerChoice = getComputerChoice();

  if (humanChoice === computerChoice) {
    resultsDiv.textContent = "🤝 Empate";
    return;
  }

  if (
    (humanChoice === "piedra" && computerChoice === "tijeras") ||
    (humanChoice === "papel" && computerChoice === "piedra") ||
    (humanChoice === "tijeras" && computerChoice === "papel")
  ) {
    humanScore++;
    resultsDiv.textContent = `¡Ganas! ${humanChoice} vence a ${computerChoice}`;
  } else {
    computerScore++;
    resultsDiv.textContent = `¡Pierdes! ${computerChoice} vence a ${humanChoice}`;
  }

  updateScore();
  checkWinner();
}

// actualizar marcador
function updateScore() {
  scoreDiv.textContent = `Humano: ${humanScore} | Computadora: ${computerScore}`;
}

// verificar ganador
function checkWinner() {
  if (humanScore === 5) {
    resultsDiv.textContent = "🎉 ¡Yay, ganaste el juego!";
    disableButtons();
  } else if (computerScore === 5) {
    resultsDiv.textContent = "💀 Jajajsjjsj La computadora te ganó";
    disableButtons();
  }
}

// desactivar botones al final
function disableButtons() {
  buttons.forEach(button => button.disabled = true);
}

// botones + eventos
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    playRound(button.id);
  });
});
