import {playBreakSoundIfEnabled, playFocusSoundIfEnabled} from "../settings/sounds.js";
import {formatTime, parseTime} from "./timeUtils.js"

/*DOM Elements*/
const timeInput = document.getElementById("time");

const focusButton = document.getElementById("focus");
const breakButton = document.getElementById("break");
const stopwatchButton = document.getElementById("stopwatch");

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

const totalTime = document.getElementById("focus-time");

/*
* TODO
*  - create currentMode
*  - add input validation
*  - updated SwitchMode
* */

/* States */
let timeLeft = 25 * 60;
let timerInterval = null;
let focusTime = 0;

/* UI functions */

function displayTime() {
    timeInput.value = formatTime(timeLeft);
}

function displayFocusTime() {
    totalTime.textContent = formatTime(focusTime, true);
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
    displayFocusTime();
    saveFocusTime();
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

function getTodayDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function setFocusTime(seconds) {
    focusTime = seconds;
    displayFocusTime();
}

function saveFocusTime() {
    localStorage.setItem("total-time", focusTime);
    localStorage.setItem("focus-date", getTodayDate());
}

function loadFocusTime() {
    const savedDate = localStorage.getItem("focus-date");
    const today = getTodayDate();

    if (savedDate === today) {
        const seconds = Number(localStorage.getItem("total-time") ?? 0);
        setFocusTime(seconds);
    } else {
        setFocusTime(0);
        saveFocusTime();
    }
}

export function initTimer() {
    loadFocusTime();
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