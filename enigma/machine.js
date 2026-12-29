/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */


const lampboard = document.getElementById("lampboard");

const rows = [
    "QWERTZUIO",
    "ASDFGHJK",
    "PYXCVBNML"
];

rows.forEach(row => {
    const container = document.createElement("div");
    container.className = "lamp-row";

    for (const letter of row) {
        const lamp = document.createElement("span");

        lamp.className = "lamp";
        lamp.id = "lamp-" + letter;
        lamp.textContent = letter;

        container.appendChild(lamp);
    }

    lampboard.appendChild(container);
});

function lightLamp(letter) {
    document.querySelectorAll(".lamp").forEach(lamp => {
        lamp.classList.toggle(
            "active",
            lamp.id === "lamp-" + letter
        );
    });
}

const value = id => document.getElementById(id).value;

document.getElementById("enigma-form")
.addEventListener("submit", async event => {

    event.preventDefault();
    if (document.querySelector("button[type='submit']").disabled) return;

    const status = document.getElementById("status");
    const result = document.getElementById("result");

    localizedStatus(status, "Processing...");
    result.value = "";
    clearSignal();
    lightLamp("");

    try {
        const response = await enigmaRequest("/api/encrypt", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                order: value("order"),
                positions: value("positions"),
                rings: value("rings"),
                plugboard: value("plugboard"),
                message: value("message")
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

const button = document.querySelector("button[type='submit']");
button.disabled = true;
const rotorOrder = value("order").trim().toUpperCase().split(/\s+/);
rotorOrder.forEach((name,index)=>document.getElementById("name"+(index+1)).textContent=name);

try {
    if (data.trace && data.trace.length === data.result.length) {
        for (const step of data.trace) {

            step.positions.forEach((letter, index) => {
                document.getElementById("rotor" + (index + 1))
                    .textContent = letter;
            });

            result.value += step.output;

            lightLamp(step.output);
            showSignal(step.signal, step.positions);

            await new Promise(resolve => setTimeout(resolve, 150));
        }
    } else {
        result.value = data.result;
	lightLamp(data.result.slice(-1));
        if (data.trace.length) showSignal(data.trace[data.trace.length - 1].signal, data.trace[data.trace.length - 1].positions);
    }
} finally {
    button.disabled = false;
}
const order = value("order").trim().toUpperCase().split(/\s+/);

data.rotor_positions.forEach((letter, index) => {
    document.getElementById("rotor" + (index + 1))
        .textContent = letter;

    document.getElementById("name" + (index + 1))
        .textContent = order[index];
});

        localizedStatus(status, "Message processed successfully.");

    } catch (error) {
        localizedStatus(status, error.message);
    }
});
