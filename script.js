let computerScore = 0;
let humanScore = 0;

function getComputerChoice() {
	const randomNumber = Math.floor(Math.random() * 3);
	switch (randomNumber) {
		case 0: return ("rock");
		case 1: return ("paper");
		case 2: return ("scissors");
		default: return ("This should never happen");
	}
}

function getHumanChoice() {
	return (window.prompt("Enter either rock, paper or scissors").toLowerCase());
}

function playRound(humanChoice, computerChoice) {
	const fightResultPara = document.getElementById("fightResultPara");
	const scorePara = document.getElementById("scorePara");
	const winnerPara = document.getElementById("winnerPara");
	winnerPara.textContent = "";

	// console.log("humanChoice : ", humanChoice);
	// console.log("computerChoice : ", computerChoice);
	if (humanChoice === computerChoice) {
		fightResultPara.textContent = `It's a draw ! You used ${humanChoice} against the computer's ${computerChoice} !`;
		return;
	}

	if ((humanChoice === "rock" && computerChoice === "scissors")
		|| (humanChoice === "scissors" && computerChoice === "paper")
		|| (humanChoice === "paper" && computerChoice === "rock")) {
		fightResultPara.textContent = `You win ! You used ${humanChoice} against the computer's ${computerChoice} !`;
		humanScore++;
	} else {
		fightResultPara.textContent = `You lose ! the computer used ${computerChoice} against your ${humanChoice} !`;
		computerScore++;
	}
	scorePara.textContent = `Scores : You ${humanScore} VS ${computerScore} computer`;

	if (humanScore === 5 && computerScore < 5) {
		winnerPara.textContent = `You win ! You reached ${humanScore} points before the computer that has ${computerScore} !`;
		humanScore = 0;
		computerScore = 0;
	} else if (computerScore === 5 && humanScore < 5) {
		winnerPara.textContent = `You lose ! The computer reached ${computerScore} points before you that has ${humanScore} !`;
		humanScore = 0;
		computerScore = 0;
	}
}

const rockButton = document.getElementById("rockButton");
const paperButton = document.getElementById("paperButton");
const scissorsButton = document.getElementById("scissorsButton");
const buttonList = [rockButton, paperButton, scissorsButton];

buttonList.forEach((button) => {
	button.addEventListener("click", () => {
		playRound(button.textContent, getComputerChoice());
	});
});


/* ************************************************************************** */
/*                          TEST: getComputerChoice()                         */
/* ************************************************************************** */
/**
 * Loop to generate multiple answers.
 * If the code is done correctly, it should display all 3 options at least once
 * Unless you are very lucky/unlucky. Which can still be a possibility :D
 * */
function test_getComputerChoice() {
	const testCount = 15;
	console.log("TEST : getComputerChoice() | number of tests done :", testCount);
	for (let i = 0; i < testCount; i++) {
		console.log(getComputerChoice());
	}
}

/* ************************************************************************** */
/*                           TEST: getHumanChoice()                           */
/* ************************************************************************** */
/**
 * Display the return value of the function getHumanChoice()
 * Should return null if the user cancel the prompt
 * Should return an empty string if OK is clicked while writing nothing
 * Should return the user input as a string if OK is clicked while writing something
 */
function test_getHumanChoice() {
	console.log("TEST : getHumanChoice()");
	console.log(getHumanChoice());
}

/* ************************************************************************** */
/*                                 TEST CALLS                                 */
/* ************************************************************************** */
// test_getComputerChoice();
// test_getHumanChoice();

function playGame() {
	for (let i = 0; i < 5; i++) {
		const humanSelection = getHumanChoice();
		const computerSelection = getComputerChoice();
		playRound(humanSelection, computerSelection);
	}
}

// playGame();