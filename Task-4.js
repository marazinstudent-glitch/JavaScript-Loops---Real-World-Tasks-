let seat = 1;
let booked = 0;
let available = 0;

do {

    if (seat % 3 === 0) {
        console.log("Seat " + seat + " - Booked");
        booked++;
    }
    else {
        console.log("Seat " + seat + " - Available");
        available++;
    }

    seat++;

} while (seat <= 50);

console.log("-------------------");
console.log("Total Seats: 50");
console.log("Booked Seats: " + booked);
console.log("Available Seats: " + available);