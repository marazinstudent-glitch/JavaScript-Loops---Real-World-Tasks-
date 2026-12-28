let order = 1;
let orderStatus;

do {

    orderStatus = prompt("Enter Order Status:");

    if (orderStatus === null) {
        console.log("Order Cancelled!");
        break;
    }

    console.log("Order " + order + " Status: " + orderStatus);

    order++;

    if (orderStatus === "Delivered") {
        console.log("Order Delivered Successfully!");
        break;
    }

} while (true);