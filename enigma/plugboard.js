/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */
const sockets = document.getElementById("sockets");
const wires = document.getElementById("plugboard-wires");
const plugInput = document.getElementById("plugboard");
const note = document.getElementById("plugboard-note");

const colors = [
    "#ef4444", "#22c55e", "#38bdf8",
    "#eab308", "#a855f7", "#f97316",
    "#ec4899", "#14b8a6", "#818cf8",
    "#f5f5f5"
];

let selected = null;

for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    const socket = document.createElement("button");

    socket.type = "button";
    socket.className = "socket";
    socket.id = "socket-" + letter;
    socket.textContent = letter;

    socket.onclick = () => connect(letter);

    sockets.appendChild(socket);
}

function getPairs() {
    const pairs = plugInput.value.toUpperCase()
        .trim().split(/\s+/).filter(Boolean);

    const used = new Set();

    if (pairs.length > 10) throw new Error("Maximum 10 pairs");

    for (const pair of pairs) {
        if (!/^[A-Z]{2}$/.test(pair) ||
            pair[0] === pair[1] ||
            used.has(pair[0]) ||
            used.has(pair[1])) {
            throw new Error("Invalid plugboard configuration");
        }

        used.add(pair[0]);
        used.add(pair[1]);
    }

    return pairs;
}

function connect(letter) {
    try {
        let pairs = getPairs();

        if (pairs.some(pair => pair.includes(letter))) {
            pairs = pairs.filter(pair => !pair.includes(letter));
            selected = null;

        } else if (selected === letter) {
            selected = null;

        } else if (selected === null) {
            selected = letter;

        } else {
            if (pairs.length >= 10) {
                throw new Error("Maximum 10 connections");
            }

            pairs.push(selected + letter);
            selected = null;
        }

        plugInput.value = pairs.join(" ");
        drawWires();

    } catch (error) {
        localizedStatus(note, error.message);
    }
}

function drawWires() {
    const ctx = wires.getContext("2d");
    const rect = wires.getBoundingClientRect();

    wires.width = rect.width;
    wires.height = rect.height;

    document.querySelectorAll(".socket").forEach(socket => {
        socket.style.borderColor = "";
        socket.classList.toggle(
            "selected",
            socket.textContent === selected
        );
    });

    try {
        const pairs = getPairs();

        pairs.forEach((pair, index) => {
            const a = document.getElementById("socket-" + pair[0]);
            const b = document.getElementById("socket-" + pair[1]);

            const ar = a.getBoundingClientRect();
            const br = b.getBoundingClientRect();

            const color = colors[index];

            a.style.borderColor = color;
            b.style.borderColor = color;

            ctx.beginPath();
            ctx.moveTo(
                ar.left + ar.width / 2 - rect.left,
                ar.top + ar.height / 2 - rect.top
            );
            ctx.lineTo(
                br.left + br.width / 2 - rect.left,
                br.top + br.height / 2 - rect.top
            );
            ctx.strokeStyle = color;
            ctx.lineWidth = 4;
            ctx.stroke();
        });

        if (selected) localizedStatus(note, "Selected {letter}; choose another letter.", {letter:selected});
        else localizedStatus(note, "{count}/10 connections", {count:pairs.length});

    } catch (error) {
        localizedStatus(note, error.message);
    }
}

plugInput.addEventListener("input", () => {
    selected = null;
    drawWires();
});

window.addEventListener("resize", drawWires);
drawWires();
