import {playBreakSound, playFinishSound, setBreakSound, setFinishSound} from "./sounds.js";

const setting = document.getElementById("setting");
const cross = document.getElementById("cross");
const settingsMenu = document.getElementById("settings-menu");
const settingsToggle = document.getElementById("settings-toggle");

const finishSelect = document.getElementById("finish-sound");
const breakSelect = document.getElementById("break-sound");

const finishPreview = document.getElementById("preview-finish");
const breakPreview = document.getElementById("preview-break");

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
}