

let studentName = document.getElementById("studentName");
let courseName = document.getElementById("courseName");

let namePreview = document.getElementById("namePreview");
let coursePreview = document.getElementById("coursePreview");

studentName.addEventListener("input", function() {
    namePreview.innerText = studentName.value;
});

courseName.addEventListener("input", function() {
    coursePreview.innerText = courseName.value;
});



let form = document.getElementById("enrollmentForm");
let message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    message.innerText = "Enrollment form submitted!";

});
