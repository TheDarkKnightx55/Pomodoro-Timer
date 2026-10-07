const sounds = {
    finish1: new Audio("audio/finish_1.mp3"),
    break1: new Audio("audio/break_1.mp3")
};

let selectedFinishSound = "finish1";
let selectedBreakSound = "break1";

export function playFinishSound() {
    sounds[selectedFinishSound].play();
}

export function playBreakSound() {
    sounds[selectedBreakSound].play();
}