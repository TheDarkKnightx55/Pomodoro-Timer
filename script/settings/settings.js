import {playBreakSound, playFocusSound, setBreakSound, setFocusSound, setBreakVolume, setFocusVolume, setFocusEnabled, setBreakEnabled} from "./sounds.js";
import {setTheme} from "./themes.js";

const setting = document.getElementById("setting");
const cross = document.getElementById("cross");
const settingsMenu = document.getElementById("settings-menu");
const settingsToggle = document.getElementById("settings-toggle");
const settingTitles = document.querySelectorAll(".settings-option-title");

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

    // Setting menu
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


    // Setting options
    settingTitles.forEach(title => {
        title.addEventListener("click", () => {
            const content = title.nextElementSibling;

            content.classList.toggle("visible");
            title.classList.toggle("active");
        })
    })

    // Sounds settings
    setFocusEnabled(focusActive.checked);
    setBreakEnabled(breakActive.checked);

    focusActive.addEventListener("change", () => {
        setFocusEnabled(focusActive.checked);
    });

    breakActive.addEventListener("change", () => {
        setBreakEnabled(breakActive.checked);
    });

    focusOutput.textContent = `${focusSlider.value}%`;
    breakOutput.textContent = `${breakSlider.value}%`;

    focusSlider.addEventListener("input", function() {
        focusOutput.textContent = `${this.value}%`;
        setFocusVolume(this.value);
    })

    breakSlider.addEventListener("input", function() {
        breakOutput.textContent = `${this.value}%`;
        setBreakVolume(this.value);
    })

    focusSelect.addEventListener("change", () => {
        setFocusSound(focusSelect.value);
    });

    breakSelect.addEventListener("change", () => {
        setBreakSound(breakSelect.value);
    });

    focusPreview.addEventListener("click", () => {
        playFocusSound();
    });

    breakPreview.addEventListener("click", () => {
        playBreakSound();
    })

    // Theme settings
    themeSelect.addEventListener("change", () => {
        setTheme(themeSelect.value);
    })
}