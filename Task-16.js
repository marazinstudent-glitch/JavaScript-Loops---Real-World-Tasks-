let product = 1;
let subtotal = 0;
let discount;
let grandTotal;

do {

    let price = Number(prompt(
        "Enter Product " + product + " Price:"
    ));

    subtotal = subtotal + price;

    console.log("Product " + product + " Price: " + price);

    product++;

} while (product <= 3);

discount = subtotal * 0.10;
grandTotal = subtotal - discount;

console.log("-------------------");
console.log("Subtotal: " + subtotal);
console.log("Discount: " + discount);
console.log("Grand Total: " + grandTotal);