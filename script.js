for (var i = 0; i < 7; i++) {
    document.querySelectorAll("button")[i].addEventListener("click", function () {
        var buttonInnerHtml = this.innerHTML;
        makeSound(buttonInnerHtml);
    });
}

// Detecting keyboard presses
document.addEventListener("keydown", function (event) {
    makeSound(event.key);
});

// Function to play sound based on key
function makeSound(key) {
    switch (key) {
        case "w":
            var tom_1 = new Audio("./w-guitar.wav");
            tom_1.play();
            break;
        case "a":
            var tom_2 = new Audio("./a-guitar.wav");
            tom_2.play();
            break;
        case "s":
            var tom_3 = new Audio("./s-guitar.wav");
            tom_3.play();
            break;
        case "d":
            var tom_4 = new Audio("./d-guitar.wav");
            tom_4.play();
            break;
        case "j":
            var crash = new Audio("./j-guitar.wav");
            crash.play();
            break;
        case "k":
            var kick_bass = new Audio("./k-guitar.wav");
            kick_bass.play();
            break;
        case "l":
            var snare = new Audio("./l-guitar.wav");
            snare.play();
            break;
        default:
            break;
    }
}