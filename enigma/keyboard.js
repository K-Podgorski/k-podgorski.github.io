/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */

const keyboard = document.getElementById("keyboard");

let keyboardBusy = false;

rows.forEach(row => {
    const container = document.createElement("div");
    container.className = "key-row";

    for (const letter of row) {
        const key = document.createElement("button");

        key.type = "button";
        key.className = "key";
        key.textContent = letter;

        key.addEventListener("click", () => pressKey(letter));

        container.appendChild(key);
    }

    keyboard.appendChild(container);
});

async function pressKey(letter) {

    const input = document.getElementById("message");
    const result = document.getElementById("result");
    const status = document.getElementById("status");
    const submit = document.querySelector("button[type='submit']");

    if (keyboardBusy || submit.disabled) return;

    keyboardBusy = true;
    submit.disabled = true;

    const message = input.value + letter;
    const order = value("order");

    try {
        const response = await enigmaRequest("/api/encrypt", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                order: order,
                positions: value("positions"),
                rings: value("rings"),
                plugboard: value("plugboard"),
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        input.value = message;
        result.value = data.result;

        lightLamp(data.result.slice(-1));

	if (data.trace.length) {
	    const lastStep = data.trace[data.trace.length - 1];
	    if (lastStep) showSignal(lastStep.signal, lastStep.positions);
	}

        data.rotor_positions.forEach((letter, index) => {
            document.getElementById("rotor" + (index + 1))
                .textContent = letter;

            document.getElementById("name" + (index + 1))
                .textContent = order.trim().toUpperCase().split(/\s+/)[index];
        });

        localizedStatus(status, "Key processed.");

    } catch (error) {
        localizedStatus(status, error.message);
    } finally {
        keyboardBusy = false;
        submit.disabled = false;
    }
}
