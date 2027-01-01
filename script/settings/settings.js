import {playBreakSound, playFocusSound, setBreakSound, setFocusSound, setBreakVolume, setFocusVolume, setFocusEnabled, setBreakEnabled} from "./sounds.js";
import {setTheme} from "./themes.js";
import {resetFocusTime} from "../timer/timer.js";

const setting = document.getElementById("setting");
const cross = document.getElementById("cross");
const settingsMenu = document.getElementById("settings-menu");
const settingsToggle = document.getElementById("settings-toggle");
const settingTitles = document.querySelectorAll(".settings-option-title");
const resetFocusTimeButton = document.getElementById("reset-focus-time");

// Sound settings
const focusActive = document.getElementById("focus-check");
const breakActive = document.getElementById("break-check");

const focusSelect = document.getElementById("focus-sound");
const breakSelect = document.getElementById("break-sound");

const focusPreview = document.getElementById("preview-focus");
const breakPreview = document.getElementById("preview-break");

const focusSlider = document.getElementById("focus-slider");
const breakSlider = document.getElementById("break-slider");

const focusOutput = document.getElementById("focus-output");
const breakOutput = document.getElementById("break-output");

// Theme settings
const themeSelect = document.getElementById("theme-select");

function loadSettings() {
    const savedTheme = localStorage.getItem("theme") ?? "light";
    const savedFocusSound = localStorage.getItem("focusSound") ?? "focus1";
    const savedBreakSound = localStorage.getItem("breakSound") ?? "break1";
    const savedFocusVolume = localStorage.getItem("focusVolume") ?? 100;
    const savedBreakVolume = localStorage.getItem("breakVolume") ?? 100;
    const savedFocusEnabled = (localStorage.getItem("focusEnabled") ?? "true") === "true";
    const savedBreakEnabled = (localStorage.getItem("breakEnabled") ?? "true") === "true";

    setTheme(savedTheme);
    setFocusSound(savedFocusSound);
    setBreakSound(savedBreakSound);
    setFocusVolume(savedFocusVolume);
    setBreakVolume(savedBreakVolume);
    setFocusEnabled(savedFocusEnabled);
    setBreakEnabled(savedBreakEnabled);

    themeSelect.value = savedTheme;
    focusSelect.value = savedFocusSound;
    breakSelect.value = savedBreakSound;
    focusSlider.value = savedFocusVolume;
    breakSlider.value = savedBreakVolume;
    focusActive.checked = savedFocusEnabled;
    breakActive.checked = savedBreakEnabled;

}

function initSettingsMenu() {
    setting.addEventListener("click", () => {
        settingsMenu.classList.add("visible");
        settingsToggle.classList.add("open");
    })

    cross.addEventListener("click", () => {
        closeSettings();
    });

    document.addEventListener("click", (event) => {
        const clickedInsideMenu = settingsMenu.contains(event.target);
        const clickedInsideToggle = settingsToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedInsideToggle) {
            closeSettings();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeSettings();
        }
    })
}

function initSettingsOptions() {
    settingTitles.forEach(title => {
        title.addEventListener("click", () => {
            const content = title.nextElementSibling;

            content.classList.toggle("visible");
            title.classList.toggle("active");
        })
    })
}

function initSoundSettings() {

    focusActive.addEventListener("change", () => {
        setFocusEnabled(focusActive.checked);
        localStorage.setItem("focusEnabled", focusActive.checked);
    });

    breakActive.addEventListener("change", () => {
        setBreakEnabled(breakActive.checked);
        localStorage.setItem("breakEnabled", breakActive.checked);

    });

    focusOutput.textContent = `${focusSlider.value}%`;
    breakOutput.textContent = `${breakSlider.value}%`;

    focusSlider.addEventListener("input", function() {
        focusOutput.textContent = `${this.value}%`;
        setFocusVolume(this.value);
        localStorage.setItem("focusVolume", focusSlider.value);
    })

    breakSlider.addEventListener("input", function() {
        breakOutput.textContent = `${this.value}%`;
        setBreakVolume(this.value);
        localStorage.setItem("breakVolume", breakSlider.value);
    })

    focusSelect.addEventListener("change", () => {
        setFocusSound(focusSelect.value);
        localStorage.setItem("focusSound", focusSelect.value);
    });

    breakSelect.addEventListener("change", () => {
        setBreakSound(breakSelect.value);
        localStorage.setItem("breakSound", breakSelect.value);
    });

    focusPreview.addEventListener("click", () => {
        playFocusSound();
    });

    breakPreview.addEventListener("click", () => {
        playBreakSound();
    })
}

function initThemeSettings() {
    themeSelect.addEventListener("change", () => {
        setTheme(themeSelect.value);
        localStorage.setItem("theme", themeSelect.value);
    })
}

function closeSettings() {
    settingsMenu.classList.remove("visible");
    settingsToggle.classList.remove("open");
}

function initDevSettings() {
    resetFocusTimeButton.addEventListener("click", resetFocusTime);
}

export function initSettings() {
    loadSettings();

    initSettingsMenu();
    initSettingsOptions();
    initSoundSettings();
    initThemeSettings();
    initDevSettings();
}
