const check = document.getElementById("check");

check.addEventListener("change", function () {

    const name = document.getElementById("name").value;

    let valid = true;

    for (var i = 0; i < name.length; i++) {

        let ch = name[i];

        if (!((ch >= 'A' && ch <= 'Z') ||
              (ch >= 'a' && ch <= 'z') ||
              ch == ' ')) 
          {
            valid = false;
            break;
          }
    }

    if (valid && name.length > 0) {
        console.log("Valid Input");
    }
    else {
        console.log("Invalid Input");
    }

});