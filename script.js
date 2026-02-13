const timeZones = Intl.supportedValuesOf('timeZone');
const container = document.getElementById('clockContainer');
const searchInput = document.getElementById('search');

function createClocks(filter = "") {
    container.innerHTML = "";

    timeZones
        .filter(zone => zone.toLowerCase().includes(filter.toLowerCase()))
        .forEach(zone => {

            const div = document.createElement("div");
            div.className = "clock";

            const city = document.createElement("div");
            city.className = "city";
            city.textContent = zone.replace("_", " ");

            const time = document.createElement("div");
            time.className = "time";
            time.id = zone;

            div.appendChild(city);
            div.appendChild(time);
            container.appendChild(div);
        });
}

function updateTimes() {
    const now = new Date();

    timeZones.forEach(zone => {
        const element = document.getElementById(zone);
        if (element) {
            const formatter = new Intl.DateTimeFormat('sv-SE', {
                timeZone: zone,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });

            element.textContent = formatter.format(now);
        }
    });
}

searchInput.addEventListener("input", (e) => {
    createClocks(e.target.value);
    updateTimes();
});

createClocks();
updateTimes();
setInterval(updateTimes, 1000);
