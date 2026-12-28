let fever = 0;
let eye = 0;
let heart = 0;
let sugar = 0;

let patient = 1;

do {

    let choice = Number(prompt("Select Department:\n" + "1 - Fever Person\n" + "2 - Eye Check\n" + "3 - Heart Person\n" + "4 - Sugar Person"));

    if (choice === 1) {
        fever++;
        console.log("Fever Token: " + fever);
    }
    else if (choice === 2) {
        eye++;
        console.log("Eye Token: " + eye);
    }
    else if (choice === 3) {
        heart++;
        console.log("Heart Token: " + heart);
    }
    else if (choice === 4) {
        sugar++;
        console.log("Sugar Token: " + sugar);
    }
    else {
        console.log("Invalid Department!");
        patient--;
    }

    patient++;

} while (patient <= 100);

console.log("Fever Total: " + fever);
console.log("Eye Total: " + eye);
console.log("Heart Total: " + heart);
console.log("Sugar Total: " + sugar);