function getComputerChoice() {
	const randomNumber = Math.floor(Math.random() * 3);
	switch (randomNumber) {
		case 0: return ("Rock");
		case 1: return ("Paper");
		case 2: return ("Scissors");
		default: return ("This should never happen");
	}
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

test_getComputerChoice();