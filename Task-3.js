let i = 1;

do {

    let employeeID = "EMP" + String(i).padStart(3, "0");

    console.log(employeeID);

    i++;

} while (i <= 100);