

let student1 = {
    name: "Saurabh",
    age: 21,
    city: "Bhopal",
    course: "B.Tech CSE"
};

let student2 = {
    name: "Rahul",
    age: 22,
    city: "Indore",
    course: "BCA"
};

let studentOutput = document.getElementById("studentOutput");

function inspectStudent(student, title) {

    studentOutput.innerHTML += `<h4>${title}</h4>`;

    let keys = Object.keys(student);

    studentOutput.innerHTML += `<p><b>Object Keys:</b> ${keys}</p>`;

    studentOutput.innerHTML += `<p>First Key: ${keys[0]}</p>`;
    studentOutput.innerHTML += `<p>Second Key: ${keys[1]}</p>`;
    studentOutput.innerHTML += `<p>Total Keys: ${keys.length}</p>`;

    let values = Object.values(student);

    studentOutput.innerHTML += `<p><b>Object Values:</b> ${values}</p>`;

    studentOutput.innerHTML += `<p>First Value: ${values[0]}</p>`;
    studentOutput.innerHTML += `<p>Total Values: ${values.length}</p>`;

    let entries = Object.entries(student);

    studentOutput.innerHTML += `<h5>Key-Value Pairs:</h5>`;

    studentOutput.innerHTML += `<ul>`;

    for (let [key, value] of entries) {
        studentOutput.innerHTML += `<li>${key}: ${value}</li>`;
    }

    studentOutput.innerHTML += `</ul>`;

    studentOutput.innerHTML += `<hr>`;
}

inspectStudent(student1, "Student 1 Record");
inspectStudent(student2, "Student 2 Record");



let courseFees = {
    Java: 12000,
    Python: 10000,
    WebDevelopment: 15000,
    DataScience: 20000
};

let courseOutput = document.getElementById("courseOutput");

let courses = Object.keys(courseFees);

courseOutput.innerHTML += `<h5>Course Names:</h5>`;
courseOutput.innerHTML += `<p>${courses.join(", ")}</p>`;

let fees = Object.values(courseFees);

courseOutput.innerHTML += `<h5>Course Fees:</h5>`;
courseOutput.innerHTML += `<p>${fees.join(", ")}</p>`;

courseOutput.innerHTML += `<p>First Fee: ₹${fees[0]}</p>`;

courseOutput.innerHTML += `<p>Total Fee Values: ${fees.length}</p>`;

let totalFee = fees.reduce((total, fee) => {
    return total + fee;
}, 0);

courseOutput.innerHTML += `<h5>Total Course Fee: ₹${totalFee}</h5>`;

let courseEntries = Object.entries(courseFees);

courseOutput.innerHTML += `<h5>Course-wise Fee Details:</h5>`;

courseOutput.innerHTML += `<ul>`;

for (let [course, fee] of courseEntries) {
    courseOutput.innerHTML += `<li>${course}: ₹${fee}</li>`;
}

courseOutput.innerHTML += `</ul>`;

let averageFee = totalFee / courses.length;

courseOutput.innerHTML += `<h5>Average Course Fee: ₹${averageFee}</h5>`;


courseOutput.innerHTML += `<hr>`;
courseOutput.innerHTML += `<h4>Final Course Summary</h4>`;

courseOutput.innerHTML += `<p>Total Courses: ${courses.length}</p>`;
courseOutput.innerHTML += `<p>Total Fees: ₹${totalFee}</p>`;
courseOutput.innerHTML += `<p>Average Fees: ₹${averageFee}</p>`;

