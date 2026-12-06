
/* ==========================================
   IQTA STUDENTS UNION 2026-27
   PREMIUM PROFESSIONAL SPORTS DASHBOARD
========================================== */


/* ==========================================
   1. SPORTS DATA
========================================== */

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


/* ==========================================
   2. DEPARTMENT DATA
========================================== */

const teams = [
    { name: "Civil Engineering", code: "CS", points: 0 },
    { name: "Mechanical Engineering", code: "MS", points: 0 },
    { name: "Electrical and Electronics Engineering", code: "EEE", points: 0 },
    { name: "Electronics Engineering", code: "EL", points: 10 },
    { name: "Automobile Engineering", code: "AS", points: 20 },
    { name: "Computer Engineering", code: "CP", points: 0 },
    { name: "Computer Science & Chemical Engineering", code: "CS & CH", points: 0 },
    { name: "Civil Planning & Electrical & Electric Vehicle Technology", code: "CVP & EV", points: 0 }
];


/* ==========================================
   3. ITEM RESULTS
========================================== */

const itemResults = [
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Published",
        positions: [
            { rank: "1st", department: "Electrical and Electronics Engineering" },
            { rank: "2nd", department: "Computer Science & Chemical Engineering" },
            { rank: "3rd", department: "Muhammed Sinan" }
        ]
    },
    {
        sport: "Badminton (Boys)",
        status: "Not Published",
        positions: []
    }
];


/* ==========================================
   4. DISPLAY SPORTS
========================================== */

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

                <div class="sport-icon">
                    ${sport.icon}
                </div>

                <h3>${sport.name}</h3>

                <div class="sport-status">
                    <span class="status-dot ${published ? "active" : ""}"></span>
                    ${sport.status || "Competition Event"}
                </div>

            </article>
        `;

    }).join("");

}


/* ==========================================
   5. DISPLAY ITEM RESULTS
========================================== */

function displayResults() {

    const resultList = document.getElementById("resultList");

    if (!resultList) return;

    if (itemResults.length === 0) {

        resultList.innerHTML = `
            <div class="result-card">
                <h3>Results Coming Soon</h3>
                <p>Official event results will be published here.</p>
            </div>
        `;

        return;
    }

    resultList.innerHTML = itemResults.map(result => {

        const published = result.status === "Published";

        const positionsHTML = published
            ? result.positions.map(position => `
                <div class="result-position">

                    <div class="position-number">
                        ${position.rank}
                    </div>

                    <div class="position-text">
                        ${position.department}
                    </div>

                </div>
            `).join("")
            : `
                <p class="not-published">
                    Official result has not been published yet.
                </p>
            `;

        return `
            <article class="result-card">

                <div class="result-top">

                    <h3>${result.sport}</h3>

                    <span class="result-status ${published ? "published" : ""}">
                        ${result.status.toUpperCase()}
                    </span>

                </div>

                ${positionsHTML}

            </article>
        `;

    }).join("");

}


/* ==========================================
   6. DISPLAY DEPARTMENT LEADERBOARD
========================================== */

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
            <div class="leaderboard-row ${rank === 1 && team.points > 0 ? "first-place" : ""}">

                <div class="leaderboard-rank">
                    ${String(rank).padStart(2, "0")}
                </div>

                <div class="department-info">

                    <div class="department-name">
                        ${team.name}
                    </div>

                    <div class="department-code">
                        ${team.code}
                    </div>

                </div>

                <div class="points">
                    ${team.points}
                    <small>POINTS</small>
                </div>

            </div>
        `;

    }).join("");

}


/* ==========================================
   7. UPDATE DASHBOARD STATISTICS
========================================== */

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

    if (eventCount) {
        eventCount.textContent = String(sports.length).padStart(2, "0");
    }

    if (departmentCount) {
        departmentCount.textContent = String(teams.length).padStart(2, "0");
    }

    if (publishedCount) {
        publishedCount.textContent = String(publishedResults).padStart(2, "0");
    }

    if (topDepartment) {
        topDepartment.textContent =
            sortedTeams.length && sortedTeams[0].points > 0
                ? sortedTeams[0].code
                : "TBD";
    }

}


/* ==========================================
   8. INITIALIZE WEBSITE
========================================== */

function initializeWebsite() {

    displaySports();

    displayResults();

    displayTeams();

    updateOverview();

}


/* ==========================================
   9. RUN WEBSITE
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    initializeWebsite
);
