/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */
const stages = [
    "Input",
    "Plugboard IN",
    "Right →",
    "Middle →",
    "Left →",
    "Reflector",
    "Left ←",
    "Middle ←",
    "Right ←",
    "Plugboard OUT"
];

const signalFlow = document.getElementById("signal-flow");

stages.forEach((name, index) => {
    const stage = document.createElement("div");
    stage.className = "signal-stage";

    const label = document.createElement("div");
    label.className = "signal-label";
    label.textContent = name;

    const letter = document.createElement("div");
    letter.className = "signal-letter";
    letter.id = "signal-" + index;
    letter.textContent = "-";

    stage.append(label, letter);
    signalFlow.appendChild(stage);
});

function showSignal(path) {
    if (!path) return;

    path.forEach((letter, index) => {
        document.getElementById("signal-" + index)
            .textContent = letter;
    });
}
