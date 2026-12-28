let student = 1;
let passCount = 0;
let failCount = 0;
let highest = 0;
let lowest = 100;

do {

    let marks = Number(prompt(
        "Enter Student " + student + " Marks:"
    ));

    if (marks >= 40) {
        passCount++;
    } else {
        failCount++;
    }

    if (marks > highest) {
        highest = marks;
    }

    if (marks < lowest) {
        lowest = marks;
    }

    student++;

} while (student <= 7);

console.log("-------------------");
console.log("Pass Count: " + passCount);
console.log("Fail Count: " + failCount);
console.log("Highest Marks: " + highest);
console.log("Lowest Marks: " + lowest);