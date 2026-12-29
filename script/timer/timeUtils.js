export function formatTime(totalSeconds, alwaysShowHours = false) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    if (hours > 0 || alwaysShowHours) {
        return `${hours}:${mm}:${ss}`;
    }
    return `${mm}:${ss}`;
}

export function parseTime(value) {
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