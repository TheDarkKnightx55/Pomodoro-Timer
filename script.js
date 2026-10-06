const timeInput = document.getElementById("time");
let timeLeft = 25 * 60;
let timerInterval = null;
let focusTime = 0;

const breakSound = new Audio("audio/break_1.mp3");
const finishSound = new Audio("audio/finish_1.mp3");

const focusButton = document.getElementById("focus");
const breakButton = document.getElementById("break");
const stopwatchButton = document.getElementById("stopwatch");
focusButton.classList.add("active");

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");
const totalTime = document.getElementById("total-time");

const setting = document.getElementById("setting");
const cross = document.getElementById("cross");
const settingsMenu = document.getElementById("settings-menu");
const settingsToggle = document.getElementById("settings-toggle");

function displayTime() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timeInput.value =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateTimer() {
    displayTime();

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;

        if (focusButton.classList.contains("active")) {
            finishSound.play();
        } else if (breakButton.classList.contains("active")) {
            breakSound.play();
        }
        return
    }

    timeLeft--;
}

function updateStopwatch() {
    displayTime();
    timeLeft++;
}

function updateFocusTime() {
    focusTime++;

    const minutes = Math.floor(focusTime / 60);
    const seconds = focusTime % 60;

    totalTime.textContent =
        `Focus-time: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

focusButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 25 * 60;
    displayTime();

    focusButton.classList.add("active");
    breakButton.classList.remove("active");
    stopwatchButton.classList.remove("active");
});

breakButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 5 * 60;
    displayTime();

    breakButton.classList.add("active");
    focusButton.classList.remove("active");
    stopwatchButton.classList.remove("active");

});

stopwatchButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 0;
    displayTime();

    stopwatchButton.classList.add("active");
    focusButton.classList.remove("active");
    breakButton.classList.remove("active");
})

startButton.addEventListener("click", () => {
    if (timerInterval) return;

    const [minutes, seconds] = timeInput.value.split(":").map(Number);

    timeLeft = minutes * 60 + seconds;

    if (stopwatchButton.classList.contains("active")) {
        updateStopwatch();
        timerInterval = setInterval(() => {
            updateStopwatch();
            updateFocusTime();
        }, 1000);
    } else if (focusButton.classList.contains("active")) {
        updateTimer();
        timerInterval = setInterval(() => {
            updateTimer();
            updateFocusTime();
        }, 1000);
    } else {
        updateTimer();
        timerInterval = setInterval(() => {
            updateTimer();
        }, 1000);
    }
});

stopButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
})

resetButton.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    if (breakButton.classList.contains("active")) {
        timeLeft = 5 * 60;
    } else if (focusButton.classList.contains("active")) {
        timeLeft = 25 * 60;
    } else if (stopwatchButton.classList.contains("active")) {
        timeLeft = 0;
    }
    displayTime();
});

setting.addEventListener("click", () => {
    settingsMenu.classList.toggle("visible");
    settingsToggle.classList.toggle("open");
})

cross.addEventListener("click", () => {
    settingsMenu.classList.toggle("visible");
    settingsToggle.classList.toggle("open");
});