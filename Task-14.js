let table = 1;
let occupied = 0;
let available = 0;

do {

    let status = prompt(
        "Table " + table + " Occupied or Available?"
    );

    if (status === "Occupied") {
        occupied++;
    } else {
        available++;
    }

    console.log("Table " + table + ": " + status);

    table++;

} while (table <= 10);

console.log("-------------------");
console.log("Occupied Tables: " + occupied);
console.log("Available Tables: " + available);