
let worker = {
    helmetWorn: false,
    gasLevel: 850,
    fallDetected: false,
    loraStatus: "Connected",
    location: "Zone A"
};


function updateDashboard() {

    let helmet = document.getElementById("helmet");

    if (helmet) {
        if (worker.helmetWorn) {
            helmet.innerText = "Helmet Worn";
            helmet.style.color = "green";
        } else {
            helmet.innerText = "Helmet Not Worn";
            helmet.style.color = "red";
        }
    }


    let gas = document.getElementById("gas");

    if (gas) {
        gas.innerText = worker.gasLevel + " ppm";
        gas.style.color = worker.gasLevel > 500 ? "red" : "green";
    }


    let fall = document.getElementById("fall");

    if (fall) {
        if (worker.fallDetected) {
            fall.innerText = "Fall Detected";
            fall.style.color = "red";
        } else {
            fall.innerText = "No Fall";
            fall.style.color = "green";
        }
    }


    let lora = document.getElementById("lora");

    if (lora) {
        lora.innerText = worker.loraStatus;
        lora.style.color =
            worker.loraStatus === "Connected" ? "green" : "red";
    }


    let location = document.getElementById("locationStatus");

    if (location) {
        location.innerText = worker.location;
    }

}


// AUTOMATIC SIMULATION

function automaticUpdate() {

    worker.helmetWorn = Math.random() > 0.3;

    worker.gasLevel = Math.floor(Math.random() * 1000);

    worker.fallDetected = Math.random() > 0.8;

    worker.loraStatus =
        Math.random() > 0.2 ? "Connected" : "Disconnected";

    worker.location =
        "Zone " + ["A", "B", "C"][Math.floor(Math.random() * 3)];

    updateDashboard();

    console.log("Sensor readings updated:", worker);
}


// SOS ALERT

function emergencyAlert() {

    let alert = document.getElementById("alertMessage");

    if (alert) {
        alert.innerText =
            "EMERGENCY! Worker 01 needs immediate help!";

        alert.style.color = "red";
        alert.style.fontWeight = "bold";
        alert.style.backgroundColor = "#3b1824";
        alert.style.padding = "15px";
        alert.style.borderRadius = "8px";
    }

    window.alert("SOS ALERT ACTIVATED!");
}


// ACKNOWLEDGE ALERT

function acknowledgeAlert() {

    let alert = document.getElementById("alertMessage");

    if (alert) {
        alert.innerText = "Alert Acknowledged";
        alert.style.color = "green";
        alert.style.backgroundColor = "transparent";
        alert.style.fontWeight = "bold";
    }
}


// MAKE FUNCTIONS AVAILABLE TO HTML BUTTONS

window.updateDashboard = updateDashboard;
window.emergencyAlert = emergencyAlert;
window.acknowledgeAlert = acknowledgeAlert;


// INITIAL DISPLAY

updateDashboard();


// AUTOMATIC UPDATE EVERY 3 SECONDS

setInterval(automaticUpdate, 3000);
