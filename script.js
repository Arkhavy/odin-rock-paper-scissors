function getComputerChoice() {
	const randomNumber = Math.floor(Math.random() * 3);
	switch (randomNumber) {
		case 0: return ("Rock");
		case 1: return ("Paper");
		case 2: return ("Scissors");
		default: return ("This should never happen");
	}
}

function getHumanChoice() {
	return (window.prompt("Enter either rock, paper or scissors"));
}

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
test_getComputerChoice();
test_getHumanChoice();