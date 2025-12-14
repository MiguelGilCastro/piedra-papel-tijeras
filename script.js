console.log("Hello World");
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

// prueba
console.log(getComputerChoice());



function getHumanChoice() {
  const choice = prompt("Elige: piedra, papel o tijeras");
  return choice;
}

// prueba
console.log(getHumanChoice());



function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
      console.log("Empate");
      return;
    }

    if (
      (humanChoice === "piedra" && computerChoice === "tijeras") ||
      (humanChoice === "papel" && computerChoice === "piedra") ||
      (humanChoice === "tijeras" && computerChoice === "papel")
    ) {
      humanScore++;
      console.log(`¡Ganas! ${humanChoice} vence a ${computerChoice}`);
    } else {
      computerScore++;
      console.log(`¡Pierdes! ${computerChoice} vence a ${humanChoice}`);
    }
  }

  for (let i = 1; i <= 5; i++) {
    console.log(`--- Ronda ${i} ---`);
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  console.log("=== Resultado final ===");
  console.log(`Humano: ${humanScore}`);
  console.log(`Computadora: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("🎉 ¡Ganaste el juego!");
  } else if (humanScore < computerScore) {
    console.log("💀 La computadora gana");
  } else {
    console.log("🤝 Empate");
  }
}

// iniciar el juego
playGame();
