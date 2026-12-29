let reportRenderer = null;
onLanguageChange(()=>{if(reportRenderer) reportRenderer();});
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

        delete output.dataset.dynamicKey;
        reportRenderer = () => { output.textContent = [
            t("=== CRIB ANALYSIS ==="),
            t("Positions tested: ") + data.total,
            t("Candidates: ") + data.candidates.length,
            t("Rejected: ") + data.rejected,
            t("Search reduction: ") + data.reduction + "%",
            t("Possible positions: ") + data.candidates.join(", ")
        ].join("\n"); }; reportRenderer();

    } catch (error) {
        reportRenderer = () => localizedStatus(output, error.message); reportRenderer();
    }
});

document.getElementById("recover-key")
.addEventListener("click", async () => {

    const button = document.getElementById("recover-key");
    const output = document.getElementById("crib-results");

    button.disabled = true;
    reportRenderer = () => localizedStatus(output, "Searching 17,576 keys..."); reportRenderer();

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

        delete output.dataset.dynamicKey;
        reportRenderer = () => { output.textContent = [
            t("=== KEY RECOVERY ==="),
            t("Keys tested: ") + data.attempts,
            t("Time: ") + data.time + t(" seconds"),
            t("Keys/s: ") + data.keys_per_second,
            t("Matches: ") + data.total_matches,
            "",
            ...data.matches.map(match =>
                t("KEY: ") + match.key +
                ("\n" + t("MESSAGE: ")) + match.message
            )
        ].join("\n"); }; reportRenderer();

    } catch (error) {
        reportRenderer = () => localizedStatus(output, error.message); reportRenderer();
    } finally {
        button.disabled = false;
    }
});

document.getElementById("parallel-recovery")
.addEventListener("click", async () => {

    const button = document.getElementById("parallel-recovery");
    const output = document.getElementById("crib-results");

    button.disabled = true;
    reportRenderer = () => localizedStatus(output, "Searching 1,054,560 configurations..."); reportRenderer();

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
        delete output.dataset.dynamicKey;
        reportRenderer = () => { output.textContent = [
            t("=== PARALLEL KEY RECOVERY ==="),
            t("Workers: ") + data.workers,
            t("Keys tested: ") + data.attempts,
            t("Time: ") + data.time + t(" seconds"),
            t("Keys/s: ") + data.keys_per_second,
            t("Matches: ") + data.total_matches,
            "",
            ...data.matches.map(match =>
                t("ROTORS: ") + match.rotors +
                ("\n" + t("KEY: ")) + match.key +
                ("\n" + t("MESSAGE: ")) + match.message
            )
        ].join("\n"); }; reportRenderer();

    } catch (error) {
        reportRenderer = () => localizedStatus(output, error.message); reportRenderer();
    } finally {
        button.disabled = false;
    }
});
