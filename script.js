
/* ==========================================
   IQTA STUDENTS UNION 2026-27
   SPORTS DASHBOARD
========================================== */


/* SPORTS DATA */

const sports = [
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" },
    { name: "100m Race", icon: "🏅", status: "" }
];


/* DEPARTMENT DATA */

const teams = [
    { name: "Civil Engineering", code: "CS", points: 89 },
    { name: "Mechanical Engineering", code: "MS", points: 98 },
    { name: "Electrical and Electronics Engineering", code: "EEE", points: 78 },
    { name: "Electronics Engineering", code: "EL", points: 100 },
    { name: "Automobile Engineering", code: "AS", points: 90 },
    { name: "Computer Engineering", code: "CP", points: 200 },
    { name: "Computer Science & Chemical Engineering", code: "CS & CH", points: 300 },
    { name: "Civil Planning & Electrical & Electric Vehicle Technology", code: "CVP & EV", points: 0 }
];


/* ITEM RESULTS */

const itemResults = [
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
   {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
   {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
     {
        sport: "Badminton(Boys)",
        status: "Not Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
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
