
let student = {
    name: "Saurabh",
    age: 21,
    city: "Bhopal",
    course: "B.Tech CSE",
    address: {
        city: "Bhopal",
        state: "Madhya Pradesh"
    }
};

let studentOutput = document.getElementById("studentOutput");

let { name, age, city, cours } = student;

studentOutput.innerHTML += "<h4>Student Details</h4>";

studentOutput.innerHTML += `<p>Name: ${name}</p>`;
studentOutput.innerHTML += `<p>Age: ${age}</p>`;
studentOutput.innerHTML += `<p>City: ${city}</p>`;
studentOutput.innerHTML += `<p>Course: ${course}</p>`;


let { name: onlyName, course: onlyCourse } = student;

studentOutput.innerHTML += "<h4>Name and Course</h4>";

studentOutput.innerHTML += `<p>Name: ${onlyName}</p>`;
studentOutput.innerHTML += `<p>Course: ${onlyCourse}</p>`;


let { name: studentName } = student;

studentOutput.innerHTML += `<p>Student Name: ${studentName}</p>`;


let student2 = {
    name: "Rahul",
    age: 22
};

let {
    email = "Not Provided",
    city: studentCity = "Bhopal"
} = student2;

studentOutput.innerHTML += "<h4>Default Values</h4>";

studentOutput.innerHTML += `<p>Email: ${email}</p>`;
studentOutput.innerHTML += `<p>City: ${studentCity}</p>`;


let student3 = {
    email: undefined,
    phone: null
};

let {
    email: studentEmail = "Not Provided",
    phone: studentPhone = "Not Provided"
} = student3;

studentOutput.innerHTML += "<h4>Undefined vs Null</h4>";

studentOutput.innerHTML += `<p>Email: ${studentEmail}</p>`;
studentOutput.innerHTML += `<p>Phone: ${studentPhone}</p>`;


let {
    address: {
        city: addressCity,
        state
    }
} = student;

studentOutput.innerHTML += "<h4>Address Details</h4>";

studentOutput.innerHTML += `<p>City: ${addressCity}</p>`;
studentOutput.innerHTML += `<p>State: ${state}</p>`;


studentOutput.innerHTML += "<h4>Final Student Profile</h4>";

studentOutput.innerHTML += `
    <p>Name: ${studentName}</p>
    <p>Age: ${age}</p>
    <p>Course: ${course}</p>
    <p>City: ${addressCity}</p>
    <p>State: ${state}</p>
    <p>Email: ${email}</p>
`;


let course = {
    title: "Java Programming",
    duration: "4 months",
    fee: 12000,

    instructor: {
        name: "Amit Sharma",
        experience: "5 Years"
    }
};

let courseOutput = document.getElementById("courseOutput");


function displayCourse({ title, fee, duration = "3 months" }) {

    courseOutput.innerHTML += "<h4>Course Information</h4>";

    courseOutput.innerHTML += `<p>Title: ${title}</p>`;
    courseOutput.innerHTML += `<p>Duration: ${duration}</p>`;
    courseOutput.innerHTML += `<p>Fee: ₹${fee}</p>`;
}


function displayInstructor({ instructor: { name, experience } }) {

    courseOutput.innerHTML += "<h4>Instructor Information</h4>";

    courseOutput.innerHTML += `<p>Instructor: ${name}</p>`;
    courseOutput.innerHTML += `<p>Experience: ${experience}</p>`;
}


let { title: courseName } = course;

courseOutput.innerHTML += `<p>Course Name: ${courseName}</p>`;


function displayDefaultCourse({ title = "Untitled Course" } = {}) {

    courseOutput.innerHTML += `<p>Default Course Title: ${title}</p>`;
}


let course2 = {
    title: "Web Development",
    fee: 15000,

    instructor: {
        name: "Rahul Verma",
        experience: "3 Years"
    }
};


displayCourse(course);

displayInstructor(course);

courseOutput.innerHTML += "<hr>";

displayCourse(course2);

displayInstructor(course2);


courseOutput.innerHTML += "<h4>Default Parameter Example</h4>";

displayDefaultCourse();

displayDefaultCourse({
    title: "Python Programming"
});

