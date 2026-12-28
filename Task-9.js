let file = 1;
let totalUploaded = 0;
let totalRejected = 0;

do {

    let size = Number(prompt("Enter File " + file + " Size (MB):"));

    if (size > 5) {
        console.log("File Rejected!");
        totalRejected++;
    } else if (size > 0) {
        console.log("File Uploaded Successfully!");
        totalUploaded++;
    } else {
        console.log("Invalid File Size!");
    }

    file++;

} while (file <= 5);

console.log("-------------------");
console.log("Uploaded Files: " + totalUploaded);
console.log("Rejected Files: " + totalRejected);