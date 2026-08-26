// Data Asas Kelab
function loadGameData() {
    let savedClub = localStorage.getItem('myClubData');
    let savedMarket = localStorage.getItem('myPlayerMarket');

    // Jika ada data lama yang tersimpan dalam pelayar
    if (savedClub && savedMarket) {
        clubData = JSON.parse(savedClub);
        playerMarket = JSON.parse(savedMarket);
    }
}

let clubData = {
    money: 100000,
    stadiumCapacity: 1000,
    ticketPrice: 15,
    reputation: 10,
    squadSize: 0,
    stadiumUpgradeCost: 20000
};

// Senarai Kelab Pilihan (Dengan Kekuatan OVR Masing-Masing)
let opponentClubs = [
    { name: "Real Madrid", ovr: 45 },
    { name: "Barcelona", ovr: 40 },
    { name: "Manchester City", ovr: 42 },
    { name: "Manchester United", ovr: 30 },
    { name: "Atletico Madrid", ovr: 35 }
];

let selectedOpponent = null;

let playerMarket = [
    { id: 1, name: "Ahmad Safawi", pos: "Penyerang", ovr: 15, price: 30000, bought: false },
    { id: 2, name: "Luqman Hakim", pos: "Penyerang", ovr: 20, price: 45000, bought: false },
    { id: 3, name: "Brendan Gan", pos: "Perancang", ovr: 18, price: 40000, bought: false },
    { id: 4, name: "Dion Cools", pos: "Pertahanan", ovr: 25, price: 60000, bought: false },
    { id: 5, name: "Syihan Hazmi", pos: "Penjaga Gol", ovr: 22, price: 50000, bought: false },
    { id: 6, name: "Cristiano Ronaldo", pos: "Striker", ovr: 43212, price: 50230000, bought: false },
];

function saveGameData() {
    // Tukar array playerMarket dan clubData kepada bentuk Teks (JSON)
    localStorage.setItem('myClubData', JSON.stringify(clubData));
    localStorage.setItem('myPlayerMarket', JSON.stringify(playerMarket));
}

// Akses Elemen DOM
const moneyEl = document.getElementById('money');
const stadiumCapacityEl = document.getElementById('stadium-capacity');
const reputationEl = document.getElementById('reputation');
const squadSizeEl = document.getElementById('squad-size');
const logEl = document.getElementById('log');

const opponentSelector = document.getElementById('opponent-selector');
const btnPlaySelectedMatch = document.getElementById('btn-play-selected-match');

const progressBar = document.getElementById('progress-bar');
const matchTimeEl = document.getElementById('match-time');
const liveScoreEl = document.getElementById('live-score');
const liveEventsEl = document.getElementById('live-events');
const homeTeamDisplay = document.getElementById('home-team-display');
const awayTeamDisplay = document.getElementById('away-team-display');

const btnUpgradeStadium = document.getElementById('btn-upgrade-stadium');
const marketModal = document.getElementById('market-modal');
const btnOpenMarket = document.getElementById('btn-open-market');
const btnCloseMarket = document.getElementById('btn-close-market');
const playerMarketList = document.getElementById('player-market-list');

// Kemas Kini UI Asas
function updateUI() {
    moneyEl.textContent = `$${clubData.money.toLocaleString()}`;
    stadiumCapacityEl.textContent = `${clubData.stadiumCapacity.toLocaleString()} Kerusi`;
    reputationEl.textContent = `⭐ ${clubData.reputation}`;
    squadSizeEl.textContent = clubData.squadSize;
}

function addLog(text) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = `> ${text}`;
    logEl.prepend(entry);
}

// Render Butang Pilihan Kelab Lawan
function renderOpponentButtons() {
    opponentSelector.innerHTML = '';
    opponentClubs.forEach(club => {
        const btn = document.createElement('button');
        btn.className = 'btn-opponent';
        btn.textContent = `${club.name} (OVR ${club.ovr})`;
        
        btn.addEventListener('click', () => {
            // Unselect semua butang lain
            document.querySelectorAll('.btn-opponent').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            selectedOpponent = club;
            awayTeamDisplay.textContent = club.name;
            btnPlaySelectedMatch.disabled = false;
            btnPlaySelectedMatch.textContent = `Main Menentang ${club.name}`;
        });

        opponentSelector.appendChild(btn);
    });
}

// Render Market Pemain
function renderMarket() {
    playerMarketList.innerHTML = '';
    playerMarket.forEach(player => {
        const item = document.createElement('div');
        item.className = 'player-card';
        item.innerHTML = `
            <div class="player-info">
                <h4>${player.name} (${player.pos})</h4>
                <p>Rating OVR: +${player.ovr} | Harga: $${player.price.toLocaleString()}</p>
            </div>
            <div>
                ${player.bought 
                    ? `<button disabled>Sudah Dibeli</button>` 
                    : `<button class="btn-buy-player-item" onclick="buyPlayer(${player.id})">Beli</button>`
                }
            </div>
        `;
        playerMarketList.appendChild(item);
    });
}

function buyPlayer(playerId) {
    let player = playerMarket.find(p => p.id === playerId);
    if (player && !player.bought) {
        if (clubData.money >= player.price) {
            clubData.money -= player.price;
            clubData.reputation += player.ovr;
            clubData.squadSize += 1;
            player.bought = true;

            // SIMPAN DATA SECARA AUTOMATIK DI SINI
            saveGameData();

            addLog(`Berjaya membeli ${player.name}! Kekuatan kelab +${player.ovr}.`);
            updateUI();
            renderMarket();
        } else {
            alert("Wang kelab tidak mencukupi!");
        }
    }
}

// Control Modal Market
btnOpenMarket.addEventListener('click', () => { renderMarket(); marketModal.style.display = 'block'; });
btnCloseMarket.addEventListener('click', () => { marketModal.style.display = 'none'; });
window.addEventListener('click', (e) => { if (e.target === marketModal) marketModal.style.display = 'none'; });

// Naik Taraf Stadium
btnUpgradeStadium.addEventListener('click', () => {
    if (clubData.money >= clubData.stadiumUpgradeCost) {
        clubData.money -= clubData.stadiumUpgradeCost;
        clubData.stadiumCapacity += 1000;
        addLog(`Stadium dinaik taraf! Kapasiti baru: ${clubData.stadiumCapacity}.`);
        updateUI();
    } else {
        addLog(`Wang tidak mencukupi untuk naik taraf stadium!`);
    }
});

// Simulasi Perlawanan Pilihan Kelab
btnPlaySelectedMatch.addEventListener('click', () => {
    if (!selectedOpponent) return;

    btnPlaySelectedMatch.disabled = true;
    let minute = 0;
    let homeScore = 0;
    let awayScore = 0;

    homeTeamDisplay.textContent = "Harimau FC";
    awayTeamDisplay.textContent = selectedOpponent.name;
    liveScoreEl.textContent = `0 - 0`;
    progressBar.style.width = '0%';

    const eventPool = [
        "Cubaan jarak jauh dilepaskan!",
        "Peluang keemasan di hadapan pintu gol!",
        "Kad kuning dilayangkan selepas kekasaran.",
        "Penjaga gol melakukan penyelamatan luar biasa!"
    ];

    let matchInterval = setInterval(() => {
        minute += 1;
        matchTimeEl.textContent = minute;
        progressBar.style.width = `${(minute / 90) * 100}%`;

        if (Math.random() < 0.10 && minute < 90) {
            let randomEvent = eventPool[Math.floor(Math.random() * eventPool.length)];
            
            // Peratus kebarangkalian gol berdasarkan nisbah OVR kelab anda vs kelab lawan
            let chance = clubData.reputation / (clubData.reputation + selectedOpponent.ovr);
            let isPlayerEvent = Math.random() < chance;
            let teamName = isPlayerEvent ? "Harimau FC" : selectedOpponent.name;

            if (Math.random() < 0.35) {
                if (isPlayerEvent) homeScore++;
                else awayScore++;

                liveScoreEl.textContent = `${homeScore} - ${awayScore}`;
                liveEventsEl.innerHTML = `<p class="event-text">⚽ GOL! ${teamName} menjaringkan gol pada minit ke-${minute}!</p>`;
            } else {
                liveEventsEl.innerHTML = `<p class="event-text">[${minute}'] ${teamName}: ${randomEvent}</p>`;
            }
        }

        if (minute >= 90) {
            clearInterval(matchInterval);
            btnPlaySelectedMatch.disabled = false;

            // Kutip Hasil Tiket
            let attendance = Math.min(clubData.stadiumCapacity, clubData.reputation * 100);
            let revenue = attendance * clubData.ticketPrice;
            clubData.money += revenue;

            if (homeScore > awayScore) {
                liveEventsEl.innerHTML += `<p class="event-text">🎉 Kemenangan berharga menentang ${selectedOpponent.name}!</p>`;
                addLog(`Menang lwn ${selectedOpponent.name} (${homeScore}-${awayScore}). Tiket: +$${revenue}.`);
            } else if (homeScore === awayScore) {
                liveEventsEl.innerHTML += `<p class="event-text">🔔 Keputusan Seri menentang ${selectedOpponent.name}.</p>`;
                addLog(`Seri lwn ${selectedOpponent.name} (${homeScore}-${awayScore}). Tiket: +$${revenue}.`);
            } else {
                liveEventsEl.innerHTML += `<p class="event-text">❌ Tewas di tangan ${selectedOpponent.name}.</p>`;
                addLog(`Kalah lwn ${selectedOpponent.name} (${homeScore}-${awayScore}). Tiket: +$${revenue}.`);
            }

            updateUI();
        }
    }, 80);
});

const canvas = document.getElementById('eventCanvas');
const ctx = canvas.getContext('2d');

// Sesuaikan saiz canvas dengan skrin
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Array untuk menyimpan item gula-gula
let candies = [];
const candyColors = ['#ff4d4d', '#ffffff', '#2ecc71']; // Merah, Putih, Hijau

// Class untuk membentuk objek Gula-gula
class Candy {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height; // Bermula di atas skrin
        this.size = Math.random() * 8 + 6;
        this.speedY = Math.random() * 3 + 2; // Kelajuan jatuh
        this.color = candyColors[Math.floor(Math.random() * candyColors.length)];
    }

    update() {
        this.y += this.speedY;
        // Jika gula-gula sampai di bawah, reset ke atas semula
        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        // Melukis bentuk bulatan (Gula-gula)
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

// Cipta 50 unit gula-gula
for (let i = 0; i < 50; i++) {
    candies.push(new Candy());
}

// Melukis Lampu Merah, Putih, Hijau di bahagian atas
let lightFrame = 0;
function drawHeaderLights() {
    const colors = ['#ff0000', '#ffffff', '#00ff00'];
    const totalLights = 15;
    const spacing = canvas.width / totalLights;

    lightFrame += 0.05;

    for (let i = 0; i < totalLights; i++) {
        // Kesan lampu berkelip menggunakan Math.sin
        let colorIndex = Math.floor((i + Math.sin(lightFrame) * 3) % colors.length);
        if (colorIndex < 0) colorIndex += colors.length;

        ctx.fillStyle = colors[colorIndex];
        ctx.beginPath();
        ctx.arc(i * spacing + spacing / 2, 20, 10, 0, Math.PI * 2);
        ctx.fill();
        
        // Kesan Kilauan (Glow)
        ctx.shadowBlur = 15;
        ctx.shadowColor = colors[colorIndex];
    }
    ctx.shadowBlur = 0; // Reset kesan shadow
}

// Loop Utama Animasi
function animateEvent() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Lukis Lampu
    drawHeaderLights();

    // Lukis & Kemas Kini Gula-gula
    candies.forEach(candy => {
        candy.update();
        candy.draw();
    });

    requestAnimationFrame(animateEvent);
}

// Mulakan Animasi
animateEvent();

// Jalankan paparan awal
// Jalankan muat data terlebih dahulu
loadGameData();

// Kemudian paparkan UI terkini
updateUI();
renderOpponentButtons();