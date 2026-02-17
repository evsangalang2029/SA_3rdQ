let seconds = 0;

const timerDisplay = document.getElementById("timer-display");
const gameBtn = document.getElementById("main-game-btn");
const output = document.getElementById("ending-output");
const safeInput = document.getElementById("safe-input");
const unlockBtn = document.getElementById("safe-unlock-btn");

const gameClock = setInterval(function () {

    seconds++;

    let m = Math.floor(seconds / 60);
    let s = seconds % 60;

    if (s < 10) {
        timerDisplay.textContent = m + ":0" + s;
    } else {
        timerDisplay.textContent = m + ":" + s;
    }

    if (seconds >= 600) {
        clearInterval(gameClock);
        showEnding("Nice, you did not press the button!", "M");
    }

}, 1000);

gameBtn.addEventListener("click", function () {

    if (seconds <= 5) {
        showEnding("Pressed the button immediately.", "<");
    } 
    else if (seconds <= 20) {
        showEnding("Thought about it for a bit.", "3");
    } 
    else if (seconds <= 60) {
        showEnding("Took some time to think.", "We");
    } 
    else if (seconds <= 300) {
        showEnding("You don't know what you should do, don't you?", "J");
    } 
    else if (seconds < 600) {
        showEnding("Patient little one, eh?", "Sir");
    }

    seconds = 0;

});

function showEnding(text, clue) {
    output.innerHTML = "Ending: <span style='color:white'>" + text + "</span><br>Clue: " + clue;
}

unlockBtn.addEventListener("click", function () {

    if (safeInput.value === "We<3SirJM") {
        alert("Congratulations, you have beaten the game.");
        document.body.innerHTML = "<h1>Congratulations! You won!</h1>";
    } 
    else {
        alert("Incorrect code. Try again!");
        safeInput.value = "";
    }

});
