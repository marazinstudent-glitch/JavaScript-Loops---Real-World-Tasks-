let student = 1;
let total = 0;
let pass = 0;

do {

    let marks = Number(prompt("Enter Student " + student + " Marks:"));

    total = total + marks;

    if (marks >= 35) {
        pass++;
    }

    student++;

} while (student <= 10);

let average = total / 10;

console.log("Total Marks: " + total);
console.log("Average Marks: " + average);
console.log("Pass Count: " + pass);