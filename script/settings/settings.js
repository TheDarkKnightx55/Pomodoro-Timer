import {playBreakSound, playFinishSound, setBreakSound, setFinishSound, setBreakVolume, setFinishVolume, setFinishEnabled, setBreakEnabled} from "./sounds.js";
import {setTheme} from "./themes.js";

const setting = document.getElementById("setting");
const cross = document.getElementById("cross");
const settingsMenu = document.getElementById("settings-menu");
const settingsToggle = document.getElementById("settings-toggle");

// Sound settings
const finishActive = document.getElementById("finish-check");
const breakActive = document.getElementById("break-check");

const finishSelect = document.getElementById("finish-sound");
const breakSelect = document.getElementById("break-sound");

const finishPreview = document.getElementById("preview-finish");
const breakPreview = document.getElementById("preview-break");

const finishSlider = document.getElementById("finish-slider");
const breakSlider = document.getElementById("break-slider");

const finishOutput = document.getElementById("finish-output");
const breakOutput = document.getElementById("break-output");

// Theme settings
const themeSelect = document.getElementById("theme-select");

const DEV_MODE = true;

function closeSettings() {
    settingsMenu.classList.remove("visible");
    settingsToggle.classList.remove("open");
}

export function initSettings() {

    if(DEV_MODE) {
        settingsMenu.classList.add("visible");
        settingsToggle.classList.add("open");
    }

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

    // Sounds settings
    setFinishEnabled(finishActive.checked);
    setBreakEnabled(breakActive.checked);

    finishActive.addEventListener("change", () => {
        setFinishEnabled(finishActive.checked);
    });

    breakActive.addEventListener("change", () => {
        setBreakEnabled(breakActive.checked);
    });

    finishOutput.textContent = `${finishSlider.value}%`;
    breakOutput.textContent = `${breakSlider.value}%`;

    finishSlider.addEventListener("input", function() {
        finishOutput.textContent = `${this.value}%`;
        setFinishVolume(this.value);
    })

    breakSlider.addEventListener("input", function() {
        breakOutput.textContent = `${this.value}%`;
        setBreakVolume(this.value);
    })

    finishSelect.addEventListener("change", () => {
        setFinishSound(finishSelect.value);
    });

    breakSelect.addEventListener("change", () => {
        setBreakSound(breakSelect.value);
    });

    finishPreview.addEventListener("click", () => {
        playFinishSound();
    });

    breakPreview.addEventListener("click", () => {
        playBreakSound();
    })

    // Theme settings
    themeSelect.addEventListener("change", () => {
        setTheme(themeSelect.value);
    })
}