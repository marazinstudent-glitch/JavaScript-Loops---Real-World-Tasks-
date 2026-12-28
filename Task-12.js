let student = {name: "Asloof Ahamed",age: 22,course: "Software Development",marks: 85};

let keys = Object.keys(student);
let i = 0;

do {

    let key = keys[i];

    console.log("Key: " + key);
    console.log("Value: " + student[key]);
    console.log("-------------------");

    i++;

} while (i < keys.length);