const setting = document.getElementById("setting");
const cross = document.getElementById("cross");
const settingsMenu = document.getElementById("settings-menu");
const settingsToggle = document.getElementById("settings-toggle");

function closeSettings() {
    settingsMenu.classList.remove("visible");
    settingsToggle.classList.remove("open");
}

export function initSettings() {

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