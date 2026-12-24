

console.log("===== STUDENT MARKS AND COURSE ORGANIZER =====");

let courses = ["Java", "Python", "HTML", "CSS"];

let [course1, course2, course3] = courses;

console.log("First Course:", course1);
console.log("Second Course:", course2);
console.log("Third Course:", course3);

let marks = [85, 90, 78, 95];

let [first, second, third] = marks;

console.log("First Mark:", first);
console.log("Second Mark:", second);
console.log("Third Mark:", third);


let student = ["Saurabh", 21, "Bhopal", "B.Tech CSE"];

let [name, age] = student;

console.log("Student Name:", name);
console.log("Student Age:", age);


let colors = ["Red", "Green", "Blue"];

let [color1, , color3] = colors;

console.log("First Color:", color1);
console.log("Third Color:", color3);


let student2 = ["Rahul", 22];

let [studentName, studentAge, city = "Bhopal"] = student2;

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Student City:", city);


let marks2 = [80, 75];

let [mark1, mark2, mark3 = 0] = marks2;

console.log("Mark 1:", mark1);
console.log("Mark 2:", mark2);
console.log("Mark 3 (Default):", mark3);


let values = [undefined, null];

let [value1 = "Not Available", value2 = "Not Available"] = values;

console.log("Undefined Default Value:", value1);
console.log("Null Default Value:", value2);



console.log("===== CLASS REPRESENTATIVE AND STUDENT LIST =====");

let students = [
    "Saurabh",
    "Rahul",
    "Amit",
    "Rohit",
    "Vikas"
];

let [classRepresentative, ...otherStudents] = students;

console.log("Class Representative:", classRepresentative);
console.log("Other Students:", otherStudents);


let scores = [85, 90, 78, 95, 88];

let [score1, score2, ...remainingScores] = scores;

console.log("First Score:", score1);
console.log("Second Score:", score2);
console.log("Remaining Scores:", remainingScores);


let student1Score = 85;
let student2Score = 95;

console.log("Before Swapping:");
console.log("Student 1 Score:", student1Score);
console.log("Student 2 Score:", student2Score);

[student1Score, student2Score] = [student2Score, student1Score];

console.log("After Swapping:");
console.log("Student 1 Score:", student1Score);
console.log("Student 2 Score:", student2Score);


let studentMarks = [80, 90];

let [firstMark, secondMark, thirdMark = 70] = studentMarks;

console.log("First Mark:", firstMark);
console.log("Second Mark:", secondMark);
console.log("Third Mark (Default):", thirdMark);

console.log("===== PROGRAM COMPLETED =====");
