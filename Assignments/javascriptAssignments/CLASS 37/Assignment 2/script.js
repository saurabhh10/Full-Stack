
let keyboard = document.getElementById("keyboard");

keyboard.onkeydown = function() {

    document.getElementById("message").innerHTML =
        "A key was pressed!";

    document.getElementById("pressMessage").innerHTML =
        "Key Down Event Detected!";

};

keyboard.onkeyup = function() {

    document.getElementById("releaseMessage").innerHTML =
        "The key was released!";

};
