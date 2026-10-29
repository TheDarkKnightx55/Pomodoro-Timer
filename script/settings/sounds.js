const sounds = {
    focus1: new Audio("audio/focus_1.mp3"),
    focus2: new Audio("audio/focus_2.mp3"),
    focus3: new Audio("audio/focus_3.mp3"),
    focus4: new Audio("audio/focus_4.mp3"),
    focus5: new Audio("audio/focus_5.mp3"),

    break1: new Audio("audio/break_1.mp3"),
    break2: new Audio("audio/break_2.mp3"),
    break3: new Audio("audio/break_3.mp3"),
    break4: new Audio("audio/break_4.mp3"),
    break5: new Audio("audio/break_5.mp3")

};

let selectedFocusSound = "focus1";
let selectedBreakSound = "break1";

let focusEnabled = true;
let breakEnabled = true;

let breakVolume = 1;
let focusVolume = 1;

export function setFocusEnabled(enabled){
    focusEnabled = enabled;
}

export function setBreakEnabled(enabled){
    breakEnabled = enabled;
}

export function playFocusSound() {
    sounds[selectedFocusSound].play();
}

export function playBreakSound() {
    sounds[selectedBreakSound].play();
}

export function playFocusSoundIfEnabled() {
    if (focusEnabled) {
        playFocusSound();
    }
}

export function playBreakSoundIfEnabled() {
    if (breakEnabled) {
        playBreakSound();
    }
}

export function setFocusSound(sound) {
    selectedFocusSound = sound;
}

export function setBreakSound(sound) {
    selectedBreakSound = sound;
}

export function setBreakVolume(volume) {
    breakVolume = volume / 100;

    Object.keys(sounds)
        .filter(name => name.startsWith("break"))
        .forEach(name => {
            sounds[name].volume = breakVolume
        });
}

export function setFocusVolume(volume) {
    focusVolume = volume / 100;

    Object.keys(sounds)
        .filter(name => name.startsWith("focus"))
        .forEach(name => {
            sounds[name].volume = focusVolume
        });
}