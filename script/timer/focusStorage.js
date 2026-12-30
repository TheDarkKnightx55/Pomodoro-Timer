function getTodayDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

export function saveFocusTime(seconds) {
    localStorage.setItem("total-time", seconds);
    localStorage.setItem("focus-date", getTodayDate());
}

export function loadFocusTime() {
    const savedDate = localStorage.getItem("focus-date");
    const today = getTodayDate();

    if (savedDate === today) {
        return Number(localStorage.getItem("total-time") ?? 0);
    } else {
        return 0;
    }
}
