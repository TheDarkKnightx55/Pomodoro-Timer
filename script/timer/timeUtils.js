export function formatTime(totalSeconds, alwaysShowHours = false) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    if (hours > 0 || alwaysShowHours) {
        return `${hh}:${mm}:${ss}`;
    }
    return `${mm}:${ss}`;
}

export function parseTime(value) {
    if (typeof value !== "string") return null;

    const normalized = value.trim().replaceAll(".", ":");
    const rawParts = normalized.split(":");

    if (normalized === "") return null;
    if (rawParts.length > 3) return null;

    if (rawParts.some(part => !/^\d+$/.test(part))) return null;

    const parts = rawParts.map(Number);

    let result;

    if (parts.length === 1) { // minutes
        result = parts[0] * 60;
    } else if (parts.length === 2) { // minutes and seconds
        const [minutes, seconds] = parts;
        if (seconds > 59) return null;

        result = minutes * 60 + seconds;
    } else if (parts.length === 3) { // hours, minutes and seconds
        const [hours, minutes, seconds] = parts;
        if (minutes > 59 || seconds > 59) return null;

        result = hours * 3600 + minutes * 60 + seconds;

    }
    return Number.isSafeInteger(result) ? result : null;
}