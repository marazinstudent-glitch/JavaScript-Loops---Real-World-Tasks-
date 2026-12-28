let server = 1;
let serverStatus;

do {

    serverStatus = prompt("Enter Server Status (Online/Offline):");

    console.log("Server Status: " + serverStatus);

    if (serverStatus === "Offline") {
        console.log("Server Disconnected!");
        break;
    }

    server++;

} while (true);

console.log("Monitoring Stopped!");