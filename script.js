
/* ==========================================
   IQTA STUDENTS UNION 2026-27
   SPORTS DASHBOARD
========================================== */


/* SPORTS DATA */

const sports = [
    { name: "100m Race", icon: "🏅", status: "Men & Women" },
    { name: "200m Race", icon: "🏅", status: "Men & Women" },
    { name: "400m Race", icon: "🏅", status: "Men & Women" },
    { name: "800m Race", icon: "🏅", status: "Men & Women" },
    { name: "1500m Race", icon: "🏅", status: "Men & Women" },
    { name: "5000m Race", icon: "🏅", status: "Men" },
    { name: "10,000m Race", icon: "🏅", status: "Men" },
    { name: "4*100m Relay", icon: "🏅", status: "Men & Women" },
    { name: "4*400m Relay", icon: "🏅", status: "Men & Women" },
    { name: "Shot Put", icon: "🏅", status: "Men & Women" },
    { name: "Discus Throw", icon: "🏅", status: "Men & Women" },
    { name: "Javelin Throw", icon: "🏅", status: "Men & Women" },
    { name: "Hammer Throw", icon: "🏅", status: "Men" },
    { name: "Long Jump", icon: "🏅", status: "Men & Women" },
    { name: "High Jump", icon: "🏅", status: "Men & Women" },
    { name: "Triple Jump", icon: "🏅", status: "Men" }
];


/* DEPARTMENT DATA */

const teams = [
    { name: "Civil Engineering", code: "CS", points: 0 },
    { name: "Mechanical Engineering", code: "MS", points: 0 },
    { name: "Electrical and Electronics Engineering", code: "EEE", points: 0 },
    { name: "Electronics Engineering", code: "EL", points: 0 },
    { name: "Automobile Engineering", code: "AS", points: 0 },
    { name: "Computer Engineering", code: "CP", points: 200 },
    { name: "Computer Science & Chemical Engineering", code: "CS & CH", points: 300 },
    { name: "Civil Planning & Electrical & Electric Vehicle Technology", code: "CVP & EV", points: 100 }
];


/* ITEM RESULTS */

const itemResults = [
    {
        sport: "100m Race(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "100m Race(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "200m Race(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "200m Race(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "400m Race(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "400m Race(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "800m Race(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "800m Race(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "1500m Race(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "1500m Race(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "5000m Race(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "10,000m Race(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "4*100m Relay(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "4*100m Relay(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "4*400m Relay(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "4*400m Relay(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Shot Put(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Shot Put(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Discus Throw(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Discus Throw(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Javelin Throw(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Javelin Throw(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Hammer Throw(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Long Jump(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Long Jump(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "High Jump(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "High Jump(Women)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    },
    {
        sport: "Triple Jump(Men)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Computer Science & Chemical Engineering" }
        ]
    }
];


/* DISPLAY SPORTS */

function displaySports() {
    const matchList = document.getElementById("matchList");
    if (!matchList) return;

    matchList.innerHTML = sports.map((sport, index) => {
        const published = sport.status === "Published";

        return `
            <article class="sport-card">
                <span class="sport-number">
                    EVENT ${String(index + 1).padStart(2, "0")}
                </span>
                <div class="sport-icon">${sport.icon}</div>
                <h3>${sport.name}</h3>
                <div class="sport-status">
                    <span class="status-dot"
                        style="${published ? 'background:#b7ff35' : ''}">
                    </span>
                    ${sport.status}
                </div>
            </article>
        `;
    }).join("");
}


/* DISPLAY RESULTS */

function displayResults() {
    const resultList = document.getElementById("resultList");
    if (!resultList) return;

    resultList.innerHTML = itemResults.map(result => {
        const published = result.status === "Published";

        const positionsHTML = published
            ? result.positions.map(position => `
                <div class="result-position">
                    <div class="position-number">${position.rank}</div>
                    <div class="position-text">${position.department}</div>
                </div>
            `).join("")
            : `<p class="not-published">
                Official result has not been published yet.
               </p>`;

        return `
            <article class="result-card">
                <div class="result-top">
                    <h3>${result.sport}</h3>
                    <span class="result-status ${published ? 'published' : ''}">
                        ${result.status.toUpperCase()}
                    </span>
                </div>
                ${positionsHTML}
            </article>
        `;
    }).join("");
}


/* DISPLAY DEPARTMENT LEADERBOARD */

function displayTeams() {
    const teamList = document.getElementById("teamList");
    if (!teamList) return;

    const sortedTeams = [...teams].sort(
        (a, b) => b.points - a.points ||
        a.code.localeCompare(b.code)
    );

    teamList.innerHTML = sortedTeams.map((team, index) => {
        const rank = index + 1;

        return `
            <div class="leaderboard-row ${rank === 1 && team.points > 0 ? 'first-place' : ''}">
                <div class="leaderboard-rank">
                    ${String(rank).padStart(2, "0")}
                </div>
                <div>
                    <div class="department-name">${team.name}</div>
                    <div class="department-code">${team.code}</div>
                </div>
                <div class="points">
                    ${team.points}
                    <small>POINTS</small>
                </div>
            </div>
        `;
    }).join("");
}


/* UPDATE DASHBOARD STATISTICS */

function updateOverview() {
    const publishedResults = itemResults.filter(
        result => result.status === "Published"
    ).length;

    const sortedTeams = [...teams].sort(
        (a, b) => b.points - a.points
    );

    const eventCount = document.getElementById("eventCount");
    const departmentCount = document.getElementById("departmentCount");
    const publishedCount = document.getElementById("publishedCount");
    const topDepartment = document.getElementById("topDepartment");

    if (eventCount)
        eventCount.textContent = String(sports.length).padStart(2, "0");

    if (departmentCount)
        departmentCount.textContent = String(teams.length).padStart(2, "0");

    if (publishedCount)
        publishedCount.textContent = String(publishedResults).padStart(2, "0");

    if (topDepartment)
        topDepartment.textContent = sortedTeams[0].points > 0
            ? sortedTeams[0].code
            : "TBD";
}


/* INITIALIZE WEBSITE */

function initializeWebsite() {
    displaySports();
    displayResults();
    displayTeams();
    updateOverview();
}


/* RUN */

document.addEventListener("DOMContentLoaded", initializeWebsite);


/* AUTOMATIC PAGE UPDATE - EVERY 60 SECONDS */

setInterval(() => {
    window.location.reload();
}, 60000);
