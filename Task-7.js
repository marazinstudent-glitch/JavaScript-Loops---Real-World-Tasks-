let employee = 1;
let totalExpense = 0;

do {

    let status = prompt(
        "Employee " + employee + " Active or Inactive?"
    );

    if (status === "Inactive") {
        console.log("Employee " + employee + " Skipped");
        employee++;
        continue;
    }

    let salary = Number(prompt(
        "Enter Employee " + employee + " Salary:"
    ));

    totalExpense = totalExpense + salary;

    console.log("Employee " + employee + " Salary: " + salary);

    employee++;

} while (employee <= 5);

console.log("-------------------");
console.log("Total Salary Expense: " + totalExpense);