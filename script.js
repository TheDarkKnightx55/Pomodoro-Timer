const timeInput = document.getElementById("time");
let timeLeft = 25 * 60;
let timerInterval;

const breakSound = new Audio("audio/break_1.mp3");
const finishSound = new Audio("audio/finish_1.mp3");

const focusButton = document.getElementById("focus");
const breakButton = document.getElementById("break");

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

function updateTimer(){
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timeInput.value =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 0){
        clearInterval(timerInterval);
        timerInterval = null;

        if(focusButton.classList.contains("active")){
            finishSound.play();
        }
        if(breakButton.classList.contains("active")){
            breakSound.play();
        }
        return
    }

    timeLeft--;
}

focusButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 25 * 60;
    timeInput.value = "25:00";

    focusButton.classList.add("active");
    breakButton.classList.remove("active");
});

breakButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 5 * 60;
    timeInput.value = "05:00";

    breakButton.classList.add("active");
    focusButton.classList.remove("active");
});

startButton.addEventListener("click", () => {
    if(timerInterval) return;

    const [minutes, seconds] = timeInput.value.split(":").map(Number);

    timeLeft = minutes * 60 + seconds;

    updateTimer();

    timerInterval = setInterval(() => {
        updateTimer();

    }, 1000);

});

stopButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
})

resetButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    if(breakButton.classList.contains("active")) {
        timeLeft = 5 * 60;
        timeInput.value = "05:00";
    } else {
        timeLeft = 25 * 60;
        timeInput.value = "25:00";
    }
    updateTimer();
});