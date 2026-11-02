const check = document.getElementById("check");

check.addEventListener("change", function () {

    const name = document.getElementById("name").value;

    let valid = true;

    for (var i = 0; i < name.length; i++) {


        if ((name.charAt(i) >= "A" && name.charAt(i) <= "Z") ||
              (name.charAt(i)>= "a" && name.charAt(i)<= "z") ||
              name.charAt(i) == " ")
          {
            console.log("Valid Input");
          }
         else 
          {
           console.log("Invalid Input");
           }
   }


});  