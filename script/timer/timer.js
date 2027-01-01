import {playBreakSoundIfEnabled, playFocusSoundIfEnabled} from "../settings/sounds.js";
import {formatTime, parseTime} from "./timeUtils.js"
import {saveFocusTime, loadFocusTime} from "./focusStorage.js"

/*DOM Elements*/
const timeInput = document.getElementById("time");

const focusButton = document.getElementById("focus");
const breakButton = document.getElementById("break");
const stopwatchButton = document.getElementById("stopwatch");

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

const totalTime = document.getElementById("focus-time");

/* Configurations*/
const MODES = {
    focus: {
        duration: 25 * 60,
        button: focusButton
    },
    break: {
        duration: 5 * 60,
        button: breakButton
    },
    stopwatch: {
        duration: 0,
        button: stopwatchButton
    }
};

/* States */
let currentMode = "focus";
let timeLeft = MODES[currentMode].duration;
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
    timeLeft--;

    displayTime();

    if (timeLeft <= 0) {
        stopTimer();

        if (currentMode === "focus") {
            playFocusSoundIfEnabled();
        } else if (currentMode === "break") {
            playBreakSoundIfEnabled();
        }
    }
}

function updateStopwatch() {
    timeLeft++;
    displayTime();
}

function updateFocusTime() {
    focusTime++;
    displayFocusTime();
    saveFocusTime(focusTime);
}

function startTimer() {
    if (timerInterval) return;

    const parsedTime = parseTime(timeInput.value);

    if (parsedTime === null) return;
    timeInput.readOnly = true;
    timeLeft = parsedTime;

    timerInterval = setInterval(tick, 1000);
}

function tick() {

    if (currentMode === "stopwatch") {
        updateStopwatch();
        updateFocusTime();
    } else if (currentMode === "focus") {
        updateTimer();
        updateFocusTime();
    } else {
        updateTimer();
    }
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeInput.readOnly = false;
}

function resetTimer() {
    stopTimer();
    timeLeft = MODES[currentMode].duration;
    displayTime();
}

function switchMode(mode) {
    stopTimer();

    currentMode = mode;
    timeLeft = MODES[mode].duration;

    Object.entries(MODES).forEach(([key, value]) => {
        value.button.classList.toggle("active", key === mode);
    });

    displayTime();
}

/* Input Controls */
function sanitizeInput() {
    timeInput.value = timeInput.value.replace(/[^0-9:.]/g, "");
}

function handleTimeInput() {
    const seconds = parseTime(timeInput.value);

    if (seconds === null) {
        displayTime();
        return;
    }

    timeLeft = seconds;
    displayTime();
}

function setFocusTime(seconds) {
    focusTime = seconds;
    displayFocusTime();
}

export function initTimer() {
    setFocusTime(loadFocusTime());

    focusButton.classList.add("active");

    displayTime();

    startButton.addEventListener("click", startTimer);
    stopButton.addEventListener("click", stopTimer);
    resetButton.addEventListener("click", resetTimer);

    focusButton.addEventListener("click", () => switchMode("focus"));
    breakButton.addEventListener("click", () => switchMode("break"));
    stopwatchButton.addEventListener("click", () => switchMode("stopwatch"));

    timeInput.addEventListener("input", sanitizeInput);
    timeInput.addEventListener("blur", handleTimeInput);
}

export function resetFocusTime() {
    setFocusTime(0);
    saveFocusTime(0);
}