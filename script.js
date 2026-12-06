const BULLETIN_URL =
    "https://raw.githubusercontent.com/SFS-1-6-RP-Reborn/SFS1.6ManagerConfigs/main/board.json";

const LAUNCH_RECORDS_URL =
    "https://raw.githubusercontent.com/SFS-1-6-RP-Reborn/SFS1.6RoleplayConfigs/main/LaunchRecords.json";

const RELATIONS_URL =
    "https://raw.githubusercontent.com/SFS-1-6-RP-Reborn/SFS1.6RoleplayConfigs/main/Relations.json";

const AGENCIES_URL =
    "https://raw.githubusercontent.com/SFS-1-6-RP-Reborn/SFS1.6RoleplayConfigs/main/SpaceAgencyConfigs.json";

const PRICES_URL =
    "https://raw.githubusercontent.com/SFS-1-6-RP-Reborn/SFS1.6RoleplayConfigs/main/SFS%201.6%20RP%20Money%20System.txt";

async function fetchJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return await response.json();
}

async function loadAnnouncements() {
    const container = document.getElementById("announcements");

    if (!container) return;

    try {
        const data = await fetchJSON(BULLETIN_URL);

        container.innerHTML = "";

        for (const title in data) {
            const announcement = data[title];

            const card = document.createElement("div");
            card.className = `card ${(announcement.status || "").toLowerCase()}`;

            const heading = document.createElement("div");
            heading.className = "card-title";
            heading.textContent = title;

            const paragraph = document.createElement("p");
            paragraph.textContent = announcement.text || "";

            card.appendChild(heading);
            card.appendChild(paragraph);

            container.appendChild(card);
        }

    } catch (error) {
        console.error("Announcements:", error);
        container.textContent = "Failed to load announcements.";
    }
}

async function loadLaunchRecords() {
    const container = document.getElementById("launch-records");

    if (!container) return;

    try {
        const res = await fetch(LAUNCH_RECORDS_URL);
        if (!res.ok) throw new Error("Failed to fetch launch records");

        const data = await res.json();
        const records = data.Launch_Records;

        container.innerHTML = "";

        records.forEach((r, index) => {
            const tr = document.createElement("tr");

            const launchNumber = index + 1;
            const year = Math.floor(index / 6) + 2001;

            const isFirst =
                r.event.toLowerCase().includes("first") &&
                !r.event.toLowerCase().includes("for ");

            if (isFirst) tr.classList.add("firstrecord");

            const values = [
                launchNumber,
                r.event,
                r.who,
                year
            ];

            values.forEach(value => {
                const td = document.createElement("td");
                td.textContent = value;
                tr.appendChild(td);
            });

            container.appendChild(tr);
        });

    } catch (err) {
        console.error(err);
        container.innerHTML =
            '<tr><td colspan="4">Failed to load launch records.</td></tr>';
    }
}

async function loadRelations() {
    const container = document.getElementById("relations");

    if (!container) return;

    try {
        const data = await fetchJSON(RELATIONS_URL);
        const relations = data.Relations;

        container.innerHTML = "";

        for (const relation of relations) {
            const heading = document.createElement("h3");
            heading.textContent = relation.name;

            const paragraph = document.createElement("p");
            paragraph.textContent = relation.what;

            const membersLabel = document.createElement("small");
            membersLabel.textContent = "Members:";

            container.appendChild(heading);
            container.appendChild(paragraph);
            container.appendChild(membersLabel);
            container.appendChild(document.createElement("br"));

            const members = (relation.who || "")
                .split(",")
                .map(member => member.trim());

            for (const member of members) {
                if (!member) continue;

                const small = document.createElement("small");
                small.textContent = member;

                container.appendChild(small);
                container.appendChild(document.createElement("br"));
            }
        }

    } catch (error) {
        console.error("Relations:", error);
        container.textContent = "Failed to load relations.";
    }
}


async function loadAgencies() {
    const tbody = document.querySelector("#agency-table tbody");

    if (!tbody) return;

    try {
        const data = await fetchJSON(AGENCIES_URL);
        const agencies = data.Space_Agencies;

        tbody.innerHTML = "";

        for (const agency of agencies) {
            const row = document.createElement("tr");

            const values = [
                agency.name,
                agency.owner,
                agency.type,
                "$" + agency.money,
                agency.status,
                agency.comms
            ];

            values.forEach((value, index) => {
                const cell = document.createElement("td");

                if (index === 4) {
                    const tag = document.createElement("span");
                    tag.className = "tag";
                    tag.textContent = value || "";
                    cell.appendChild(tag);
                } else {
                    cell.textContent = value || "";
                }

                row.appendChild(cell);
            });

            tbody.appendChild(row);
        }

    } catch (error) {
        console.error("Agencies:", error);
        tbody.innerHTML =
            '<tr><td colspan="6">Failed to load agencies.</td></tr>';
    }
}



async function loadPrices() {
    const container = document.getElementById("pricesCard");

    if (!container) return;

    try {
        const response = await fetch(PRICES_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch prices");
        }

        const text = await response.text();

        container.innerHTML = "";

        text.split(/\r?\n/).forEach(line => {
            if (!line.trim()) return;

            const paragraph = document.createElement("p");
            paragraph.textContent = line;

            container.appendChild(paragraph);
        });

    } catch (error) {
        console.error("Money system:", error);
        container.textContent = "Failed to load money system.";
    }
}


document.addEventListener("DOMContentLoaded", () => {
    loadAnnouncements();
    loadLaunchRecords();
    loadRelations();
    loadAgencies();
    loadPrices();
});
