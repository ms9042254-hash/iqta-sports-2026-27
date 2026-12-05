
const teams = [
    { name: "Civil Engineering (CE)", points: 0 },
    { name: "Mechanical Engineering (ME)", points: 300 },
    { name: "Electrical and Electronics Engineering (EEE)", points: 200 },
    { name: "Electronics Engineering (EL)", points: 100 },
    { name: "Automobile Engineering (AU)", points: 60 },
    { name: "Computer Engineering (CO)", points: 50 },
    { name: "Computer Science & Chemical Engineering", points: 20 },
    { name: "Civil Planning & Electrical & Electric Vehicle Technology", points: 30 }
];

function displayTeams() {

    const teamList = document.getElementById("teamList");

    const sortedTeams = [...teams].sort(
        (a, b) => b.points - a.points
    );

    teamList.innerHTML = "";

    sortedTeams.forEach((team, index) => {

        teamList.innerHTML += `
            <div class="team">
                <span class="rank">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>${team.name}</h3>

                <h2>${team.points}</h2>

                <p>POINTS</p>
            </div>
        `;

    });
}

displayTeams();
