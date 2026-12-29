import {playBreakSoundIfEnabled, playFocusSoundIfEnabled} from "./settings/sounds.js";

/*DOM Elements*/
const timeInput = document.getElementById("time");

const focusButton = document.getElementById("focus");
const breakButton = document.getElementById("break");
const stopwatchButton = document.getElementById("stopwatch");

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

const totalTime = document.getElementById("focus-time");

/* States */
let timeLeft = 25 * 60;
let timerInterval = null;
let focusTime = 0;

/* Utility Functions */

function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    if (hours > 0) {
        return `${hours}:${mm}:${ss}`;
    }
    return `${mm}:${ss}`;
}

function parseTime(value) {
    const normalized = value.trim().replaceAll(".", ":");
    const parts = normalized.split(":").map(Number);

    //**
    // TODO validate input
    // - empty inputs
    // - 5::30
    // - more than 3 parts
    // - seconds higher than 59
    // - minutes higher than 59
    // */

    if (parts.length === 1) { // minutes
        return parts[0] * 60;
    }

    if (parts.length === 2) { // minutes and seconds
        let result = 0;

        result = parts[0] * 60;
        result += parts[1];
        return result;
    }

    if (parts.length === 3) { // hours, minutes and seconds
        let result = 0;

        result = parts[0] * 60 * 60;
        result += parts[1] * 60;
        result += parts[2];
        return result;

    }
    return null;
}

/* UI functions */

function displayTime() {
    timeInput.value = formatTime(timeLeft);
}

function displayFocusTime() {
    totalTime.textContent = formatTime(focusTime);
}

/* Timer Logic */

function updateTimer() {
    displayTime();

    if (timeLeft <= 0) {
        stopTimer();

        if (focusButton.classList.contains("active")) {
            playFocusSoundIfEnabled();
        } else if (breakButton.classList.contains("active")) {
            playBreakSoundIfEnabled();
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
    displayFocusTime(focusTime)
}

function startTimer() {
    if (timerInterval) return;

    const parsedTime = parseTime(timeInput.value);

    if (parsedTime === null) return;

    timeLeft = parsedTime;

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
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    stopTimer();

    if (breakButton.classList.contains("active")) {
        timeLeft = 5 * 60;
    } else if (focusButton.classList.contains("active")) {
        timeLeft = 25 * 60;
    } else if (stopwatchButton.classList.contains("active")) {
        timeLeft = 0;
    }
    displayTime();
}

function switchMode(mode) {
    stopTimer();

    if (mode === "focus") {
        timeLeft = 25 * 60;
        focusButton.classList.add("active");
        breakButton.classList.remove("active");
        stopwatchButton.classList.remove("active");
    }

    if (mode === "break") {
        timeLeft = 5 * 60;
        breakButton.classList.add("active");
        focusButton.classList.remove("active");
        stopwatchButton.classList.remove("active");
    }

    if (mode === "stopwatch") {
        timeLeft = 0;
        stopwatchButton.classList.add("active");
        focusButton.classList.remove("active");
        breakButton.classList.remove("active");
    }
    displayTime();
}

/* Input Controls */

function sanitizeInput(){
    timeInput.value = timeInput.value.replace(/[^0-9:.]/g, "");
}

function handleTimeInput(){
    const seconds = parseTime(timeInput.value);

    if (seconds === null) {
        displayTime();
        return;
    }

    timeLeft = seconds;
    displayTime();
}


export function initTimer() {
    focusButton.classList.add("active");

    displayTime();

    startButton.addEventListener("click", startTimer);
    stopButton.addEventListener("click", stopTimer);
    resetButton.addEventListener("click", resetTimer);

    focusButton.addEventListener("click", () => switchMode("focus"));
    breakButton.addEventListener("click", () => switchMode("break"));
    stopwatchButton.addEventListener("click", () => switchMode("stopwatch"));

    timeInput.addEventListener("input",sanitizeInput);
    timeInput.addEventListener("blur", handleTimeInput);

}