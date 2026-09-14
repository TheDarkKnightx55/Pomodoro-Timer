const timeInput = document.getElementById("time");
let timeLeft = 25 * 60;
let timerInterval;

const sound = new Audio("audio/finish_1.mp3");

const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");

function updateTimer(){
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timeInput.value =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 0){
        clearInterval(timerInterval);
        timerInterval = null;
        sound.play();
        return
    }

    timeLeft--;
}

startButton.addEventListener("click", () => {
    if(timerInterval) return;

    const [minutes, seconds] = timeInput.value.split(":").map(Number);

    timeLeft = minutes * 60 + seconds;

    updateTimer();

    timerInterval = setInterval(() => {
        updateTimer();

    }, 1000);

});

pauseButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
})

resetButton.addEventListener("click", () => {

    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateTimer();
})