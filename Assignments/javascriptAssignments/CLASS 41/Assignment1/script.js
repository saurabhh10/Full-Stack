
let student = {
    name: "Saurabh",
    age: 21,

    address: {
        city: "Bhopal",
        state: "Madhya Pradesh",
        pincode: 462001
    },

    course: {
        title: "B.Tech CSE",
        duration: "4 Years"
    }
};

document.getElementById("student").innerHTML =
    "Name: " + student.name + "<br>" +
    "Age: " + student.age;

document.getElementById("address").innerHTML =
    "City: " + student.address.city + "<br>" +
    "State: " + student.address.state;

document.getElementById("course").innerHTML =
    "Course: " + student.course.title;

console.log("Pincode:", student["address"]["pincode"]);
console.log("Duration:", student["course"]["duration"]);

let property = "city";

console.log("Dynamic City:", student.address[property]);

student.address.city = "Indore";
student.address.state = "Madhya Pradesh";

student.address.landmark = "Rajwada Palace";

document.getElementById("updatedAddress").innerHTML =
    "<h3>Updated Student Address</h3>" +
    "City: " + student.address.city + "<br>" +
    "State: " + student.address.state + "<br>" +
    "Pincode: " + student.address.pincode + "<br>" +
    "Landmark: " + student.address.landmark;



let institute = {
    name: "RICR Institute",

    campus: {
        location: {
            city: "Bhopal",
            state: "Madhya Pradesh"
        }
    }
};

document.getElementById("institute").innerHTML =
    "Institute Name: " + institute.name;

document.getElementById("location").innerHTML =
    "City: " + institute.campus.location.city + "<br>" +
    "State: " + institute.campus.location.state;

console.log(institute["campus"]["location"]["city"]);
console.log(institute["campus"]["location"]["state"]);

let propertyName = "city";

console.log(
    "Dynamic City:",
    institute.campus.location[propertyName]
);

institute.campus.location.city = "Indore";

institute.campus.location.pincode = 452001;

document.getElementById("updated").innerHTML =
    "<h3>Updated Campus Information</h3>" +
    "City: " + institute.campus.location.city + "<br>" +
    "State: " + institute.campus.location.state + "<br>" +
    "Pincode: " + institute.campus.location.pincode;

let landmark = institute.campus.location.landmark?.name;

document.getElementById("optional").innerHTML =
    "Optional Property: " + landmark;

let building = institute.campus.hostel?.name;

console.log("Hostel Name:", building);
