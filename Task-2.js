let balance = 50000;

while (balance > 0) {

    let amount = Number(prompt("Enter withdrawal amount"));

    if (amount === 0) {
        break;
    }

    if (amount > 0 && amount <= balance) {
        balance = balance - amount;

        alert("Remaining Balance: " + balance);
        console.log("Withdraw: " + amount);
        console.log("Remaining Balance: " + balance);
    }
    else {
        alert("Insufficient Balance");
        console.log("Insufficient Balance");
    }
}

alert("Thank You");
console.log("Thank You");
console.log("Final Balance: " + balance);