const sounds = {
    finish1: new Audio("audio/finish_1.mp3"),
    finish2: new Audio("audio/finish_2.mp3"),
    finish3: new Audio("audio/finish_3.mp3"),
    finish4: new Audio("audio/finish_4.mp3"),
    finish5: new Audio("audio/finish_5.mp3"),

    break1: new Audio("audio/break_1.mp3"),
    break2: new Audio("audio/break_2.mp3"),
    break3: new Audio("audio/break_3.mp3"),
    break4: new Audio("audio/break_4.mp3"),
    break5: new Audio("audio/break_5.mp3")

};

let selectedFinishSound = "finish1";
let selectedBreakSound = "break1";

export function playFinishSound() {
    sounds[selectedFinishSound].play();
}

export function playBreakSound() {
    sounds[selectedBreakSound].play();
}

export function setFinishSound(sound) {
    selectedFinishSound = sound;
}

export function setBreakSound(sound) {
    selectedBreakSound = sound;
}
