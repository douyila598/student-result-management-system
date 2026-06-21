// Student Records Management System

const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 19,
        department: "Mathematics",
        scores: [40, 45, 50]
    },
    {
        id: 3,
        name: "David",
        age: 21,
        department: "Physics",
        scores: [88, 92, 84]
    },
    {
        id: 4,
        name: "Sarah",
        age: 22,
        department: "Chemistry",
        scores: [65, 75, 70]
    },
    {
        id: 5,
        name: "Grace",
        age: 20,
        department: "Biology",
        scores: [95, 90, 98]
    }
];

// 1. Display All Students
console.log("ALL STUDENTS");
for (let student of students) {
    console.log(
        `ID: ${student.id}, Name: ${student.name}, Department: ${student.department}`
    );
}

console.log("\nAVERAGE SCORES");

// Variables for best student
let bestStudent = null;
let highestAverage = 0;

// 2. Calculate Average Score
for (let student of students) {
    let total = 0;

    for (let score of student.scores) {
        total += score;
    }

    let average = total / student.scores.length;

    console.log(
        `${student.name} - Average Score: ${average.toFixed(2)}`
    );

    // 3. Determine Pass or Fail
    if (average >= 50) {
        console.log(`${student.name} - PASS`);
    } else {
        console.log(`${student.name} - FAIL`);
    }

    // 4. Find the Best Student
    if (average > highestAverage) {
        highestAverage = average;
        bestStudent = student;
    }
}

// Display Best Student
console.log("\nBest Student:");
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${highestAverage.toFixed(2)}`);