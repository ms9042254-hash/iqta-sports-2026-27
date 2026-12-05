
/* ==========================================
   IQTA STUDENTS UNION 2026-27
   SPORTS DASHBOARD
========================================== */


/* SPORTS DATA */

const sports = [
    {
        name: "Football",
        icon: "⚽",
        status: "Not Published"
    },
    {
        name: "Cricket",
        icon: "🏏",
        status: "Not Published"
    },
    {
        name: "Volleyball",
        icon: "🏐",
        status: "Not Published"
    },
    {
        name: "Badminton",
        icon: "🏸",
        status: "Published"
    },
   
    {
        name: "Table Tennis",
        icon: "🏓",
        status: "Not Published"
    },
    {
        name: "Athletics",
        icon: "🏃",
        status: "Not Published"
    },
    {
        name: "Basketball",
        icon: "🏀",
        status: "Not Published"
    },
    {
        name: "Ball Badminton",
        icon: "🥎",
        status: "Not Published"
    }
];


/* DEPARTMENT DATA */

const teams = [
    {
        name: "Civil Engineering",
        code: "CS",
        points: 0
    },
    {
        name: "Mechanical Engineering",
        code: "MS",
        points: 0
    },
    {
        name: "Electrical and Electronics Engineering",
        code: "EEE",
        points: 0
    },
    {
        name: "Electronics Engineering",
        code: "EL",
        points: 0
    },
    {
        name: "Automobile Engineering",
        code: "AS",
        points: 0
    },
    {
        name: "Computer Engineering",
        code: "CP",
        points: 0
    },
    {
        name: "Computer Science & Chemical Engineering",
        code: "CS & CH",
        points: 0
    },
    {
        name: "Civil Planning & Electrical & Electric Vehicle Technology",
        code: "CVP & EV",
        points: 0
    }
];


/* ITEM RESULTS */

const itemResults = [
    {
        sport: "Football",
        status: "Not Published",
        positions: []
    },
    {
        sport: "Cricket",
        status: "Not Published",
        positions: []
    },
    {
        sport: "Volleyball",
        status: "Not Published",
        positions: []
    },
    {
        sport: "Badminton(Boys)",
        status: "Published",
        positions: [
            {
                rank: "1st",
                department: "Electrical and Electronics Engineering"
            },
            {
                rank: "2nd",
                department: "Computer Science & Chemical Engineering"
            }
        ]
    },
   {
        sport: "Badminton(Girls)",
        status: "Published",
        positions: [
            {
                rank: "1st",
                department: "Computer Engineering"
            },
            {
                rank: "2nd",
                department: "Civil Engineering"
            }
        ]
    },
    {
        sport: "Table Tennis",
        status: "Published",
        positions: [
            {
                rank: "1st",
                department: "Mechanical Engineering"
            },
            {
                rank: "2nd",
                department: "ElectronicsEngineering"
            }
        ]
    },
    {
        sport: "Athletics",
        status: "Not Published",
        positions: []
    },
    {
        sport: "Basketball",
        status: "Not Published",
        positions: []
    },
    {
        sport: "Ball Badminton",
        status: "Not Published",
        positions: []
    }
];


/* DISPLAY SPORTS */

function displaySports() {

    const matchList = document.getElementById("matchList");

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

    resultList.innerHTML = itemResults.map(result => {

        const published = result.status === "Published";

        let positionsHTML = "";

        if (published) {

            positionsHTML = result.positions.map(position => `
                <div class="result-position">

                    <div class="position-number">
                        ${position.rank}
                    </div>

                    <div class="position-text">
                        ${position.department}
                    </div>

                </div>
            `).join("");

        } else {

            positionsHTML = `
                <p class="not-published">
                    Official result has not been published yet.
                </p>
            `;

        }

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

    const sortedTeams = [...teams].sort((a, b) => {

        return b.points - a.points ||
            a.code.localeCompare(b.code);

    });

    teamList.innerHTML = sortedTeams.map((team, index) => {

        const rank = index + 1;

        return `
            <div class="leaderboard-row ${rank === 1 && team.points > 0 ? 'first-place' : ''}">

                <div class="leaderboard-rank">
                    ${String(rank).padStart(2, "0")}
                </div>

                <div>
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


/* UPDATE DASHBOARD STATISTICS */

function updateOverview() {

    const publishedResults = itemResults.filter(
        result => result.status === "Published"
    ).length;

    const sortedTeams = [...teams].sort(
        (a, b) => b.points - a.points
    );

    document.getElementById("eventCount").textContent =
        String(sports.length).padStart(2, "0");

    document.getElementById("departmentCount").textContent =
        String(teams.length).padStart(2, "0");

    document.getElementById("publishedCount").textContent =
        String(publishedResults).padStart(2, "0");

    document.getElementById("topDepartment").textContent =
        sortedTeams[0].points > 0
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
