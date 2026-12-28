let product = 1;
let totalQuantity = 0;
let lowStock = 0;

do {

    let quantity = Number(prompt(
        "Enter Product " + product + " Quantity:"
    ));

    totalQuantity = totalQuantity + quantity;

    if (quantity < 5) {
        console.log("Low Stock Product: " + product);
        lowStock++;
    } else {
        console.log("Stock Available");
    }

    product++;

} while (product <= 5);

console.log("-------------------");
console.log("Total Quantity: " + totalQuantity);
console.log("Low Stock Products: " + lowStock);