/* Enigma M3 Cryptography Laboratory | Karol Podgorski | www.k-podgorski.com */
let lastMetrics = null;
onLanguageChange(()=>{if(lastMetrics) updateMetrics(lastMetrics);});
function updateMetrics(data) {
    lastMetrics=data;
    const locale=language==="pl"?"pl-PL":"en-GB";
    document.getElementById("metric-keys").textContent =
        data.attempts.toLocaleString(locale);

    document.getElementById("metric-time").textContent =
        data.time.toLocaleString(locale,{minimumFractionDigits:3,maximumFractionDigits:3}) + " s";

    document.getElementById("metric-speed").textContent =
        data.keys_per_second.toLocaleString(locale);

    document.getElementById("metric-workers").textContent =
        data.workers || 1;
}

let lastRecoveryReport = null;

function saveRecoveryReport(data, settings) {
    lastRecoveryReport = {
        project: "Enigma M3 Cryptanalysis Laboratory",
        timestamp: new Date().toISOString(),
        experiment: "Parallel Key Recovery",
        settings: settings,
        assumptions: {
            rings: "AAA",
            plugboard: "None",
            known_crib_position: true
        },
        results: data
    };

    document.getElementById("export-report").disabled = false;
}

document.getElementById("export-report")
.addEventListener("click", () => {

    if (!lastRecoveryReport) return;

    const json = JSON.stringify(
        lastRecoveryReport, null, 4
    );

    const blob = new Blob(
        [json],
        {type: "application/json"}
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "enigma-report-" + Date.now() + ".json";

    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
});
