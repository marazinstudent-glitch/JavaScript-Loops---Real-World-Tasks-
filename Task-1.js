let correctPassword = "1234";
let password;
let attempts = 0;

do {

    password = prompt("Enter your password:");

    if (password === correctPassword) {

        console.log("Login Successful!");

    }
    else {

        attempts++;

        console.log("Incorrect Password!");
        console.log("Attempts Used: " + attempts);

    }

} while (password !== correctPassword && attempts < 3);

if (password !== correctPassword) {

    console.log("Account Locked!");
    console.log("Total Attempts: " + attempts);
}
