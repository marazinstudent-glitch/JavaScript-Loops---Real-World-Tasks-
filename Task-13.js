let fields = ["Name", "Email", "Phone", "Address"];
let i = 0;
let missing = 0;

do {

    let value = prompt("Enter " + fields[i] + ":");

    if (value === "") {
        console.log(fields[i] + " is Missing!");
        missing++;
    } else {
        console.log(fields[i] + " Completed!");
    }

    i++;

} while (i < fields.length);

console.log("-------------------");
console.log("Missing Fields: " + missing);