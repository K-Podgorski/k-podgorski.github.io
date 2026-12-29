/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */
document.getElementById("analyze-crib")
.addEventListener("click", async () => {

    const output = document.getElementById("crib-results");

    try {
        const response = await enigmaRequest("/api/crib", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                ciphertext: document.getElementById(
                    "attack-ciphertext"
                ).value,
                crib: document.getElementById("crib").value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        output.textContent = [
            "=== CRIB ANALYSIS ===",
            "Positions tested: " + data.total,
            "Candidates: " + data.candidates.length,
            "Rejected: " + data.rejected,
            "Search reduction: " + data.reduction + "%",
            "Possible positions: " + data.candidates.join(", ")
        ].join("\n");

    } catch (error) {
        output.textContent = error.message;
    }
});

document.getElementById("recover-key")
.addEventListener("click", async () => {

    const button = document.getElementById("recover-key");
    const output = document.getElementById("crib-results");

    button.disabled = true;
    output.textContent = "Searching 17,576 keys...";

    try {
        const response = await enigmaRequest("/api/recover", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                ciphertext: document.getElementById(
                    "attack-ciphertext"
                ).value,
                crib: document.getElementById("crib").value,
                order: document.getElementById("order").value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }
        updateMetrics(data);

        output.textContent = [
            "=== KEY RECOVERY ===",
            "Keys tested: " + data.attempts,
            "Time: " + data.time + " seconds",
            "Keys/s: " + data.keys_per_second,
            "Matches: " + data.total_matches,
            "",
            ...data.matches.map(match =>
                "KEY: " + match.key +
                "\nMESSAGE: " + match.message
            )
        ].join("\n");

    } catch (error) {
        output.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});

document.getElementById("parallel-recovery")
.addEventListener("click", async () => {

    const button = document.getElementById("parallel-recovery");
    const output = document.getElementById("crib-results");

    button.disabled = true;
    output.textContent = "Searching 1,054,560 configurations...";

const settings = {
    ciphertext: document.getElementById(
        "attack-ciphertext"
    ).value,
    crib: document.getElementById("crib").value,
    offset: Number(
        document.getElementById("crib-offset").value
    )
};

    try {
        const response = await enigmaRequest("/api/parallel", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(settings)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }
	updateMetrics(data);
	saveRecoveryReport(data, settings);
        output.textContent = [
            "=== PARALLEL KEY RECOVERY ===",
            "Workers: " + data.workers,
            "Keys tested: " + data.attempts,
            "Time: " + data.time + " seconds",
            "Keys/s: " + data.keys_per_second,
            "Matches: " + data.total_matches,
            "",
            ...data.matches.map(match =>
                "ROTORS: " + match.rotors +
                "\nKEY: " + match.key +
                "\nMESSAGE: " + match.message
            )
        ].join("\n");

    } catch (error) {
        output.textContent = error.message;
    } finally {
        button.disabled = false;
    }
});
