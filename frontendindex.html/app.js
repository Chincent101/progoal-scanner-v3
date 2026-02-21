const API = "https://your-app-name.onrender.com"; // replace with your Render link

async function loadDailyPredictions() {
    const res = await fetch(`${API}/predictions/daily`);
    const data = await res.json();

    const container = document.getElementById("dailyContainer");
    container.innerHTML = "";

    data.forEach(match => {
        const card = document.createElement("div");
        card.className = "card confidence-high";

        card.innerHTML = `
            <strong>${match.match}</strong><br>
            Prediction: ${match.prediction}<br>
            Confidence: ${match.confidence}%<br>
            League: ${match.league}
        `;

        container.appendChild(card);
    });
}

async function generateJackpot() {
    const picks = document.getElementById("pickCount").value;
    const period = document.getElementById("period").value;

    const res = await fetch(`${API}/jackpot?picks=${picks}`);
    const data = await res.json();

    const container = document.getElementById("jackpotContainer");
    container.innerHTML = "<h3>Jackpot Results</h3>";

    data.forEach(item => {
        const row = document.createElement("div");
        row.className = "card confidence-mid";

        row.innerHTML = `
            ${item.rank}. ${item.match}<br>
            ${item.prediction} — ${item.confidence}%
        `;

        container.appendChild(row);
    });
}

loadDailyPredictions();
setInterval(loadDailyPredictions, 600000);
