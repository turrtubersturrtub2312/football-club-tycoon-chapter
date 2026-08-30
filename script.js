// SIMPAN DATA KE LOCALSTORAGE
function saveSocialData() {
    localStorage.setItem('myClubSocial', JSON.stringify(socialAccount));
}

// MUAT DATA DARI LOCALSTORAGE
function loadSocialData() {
    let savedSocial = localStorage.getItem('myClubSocial');
    if (savedSocial) {
        socialAccount = JSON.parse(savedSocial);
    }
}

// Simpan data secara automatik apabila pemain tutup tab / keluar dari game
window.addEventListener('beforeunload', () => {
    saveSocialData();
    saveGameData();
});

// DATA MEDIA SOSIAL
let socialAccount = {
    username: "",
    avatarUrl: "",
    followers: 0,
    posts: []
};

// ELEMEN DOM MEDIA SOSIAL
const socialModal = document.getElementById('social-modal');
const btnOpenSocial = document.getElementById('btn-open-social');
const btnCloseSocial = document.getElementById('btn-close-social');

const socialSetupSection = document.getElementById('social-setup-section');
const socialDashboard = document.getElementById('social-dashboard');

const socialUsernameInput = document.getElementById('social-username-input');
const socialAvatarInput = document.getElementById('social-avatar-input');
const btnCreateAccount = document.getElementById('btn-create-account');

const socialProfileImg = document.getElementById('social-profile-img');
const displaySocialUsername = document.getElementById('display-social-username');
const socialFollowersEl = document.getElementById('social-followers');

const postType = document.getElementById('post-type');
const postCaption = document.getElementById('post-caption');
const postFileInput = document.getElementById('post-file-input');
const btnSubmitPost = document.getElementById('btn-submit-post');
const socialFeed = document.getElementById('social-feed');

// SENARAI KOMEN RAWAK DARI PENYOKONG
const randomCommentsPool = [
    "Padu gilerr team ni! 🔥",
    "Sokong dari dulu lagi! ⚽❤️",
    "Kena beli pemain baharu ni, pertahanan agak lemah.",
    "Jurulatih mantap, strategi menjadi!",
    "Bila perlawanan seterusnya? Tak sabar nak tengok!",
    "Harimau FC terbaikk! 🐯",
    "Main elok-elok nanti kalah kena denda lagi haha 😂",
    "Komen dulu sebelum viral! 🚀"
];

// 1. KAWALAN MODAL MEDIA SOSIAL
btnOpenSocial.addEventListener('click', () => {
    loadSocialData();
    updateSocialUI();
    socialModal.style.display = 'block';
});

btnCloseSocial.addEventListener('click', () => {
    socialModal.style.display = 'none';
});

// 2. SIMPAN & MUAT DATA LOCALSTORAGE
function saveSocialData() {
    localStorage.setItem('myClubSocial', JSON.stringify(socialAccount));
}

function loadSocialData() {
    let savedSocial = localStorage.getItem('myClubSocial');
    if (savedSocial) {
        socialAccount = JSON.parse(savedSocial);
    }
}

// 3. KEMAS KINI PAPARAN UI MEDIA SOSIAL
function updateSocialUI() {
    if (socialAccount.username !== "") {
        socialSetupSection.style.display = 'none';
        socialDashboard.style.display = 'block';

        displaySocialUsername.textContent = `@${socialAccount.username}`;
        socialFollowersEl.textContent = socialAccount.followers.toLocaleString();
        if (socialAccount.avatarUrl) {
            socialProfileImg.src = socialAccount.avatarUrl;
        }
        renderFeed();
    } else {
        socialSetupSection.style.display = 'block';
        socialDashboard.style.display = 'none';
    }
}

// 4. CIPTA AKAUN BAHARU
btnCreateAccount.addEventListener('click', () => {
    const username = socialUsernameInput.value.trim();
    const file = socialAvatarInput.files[0];

    if (!username) {
        alert("Sila masukkan nama akaun!");
        return;
    }

    socialAccount.username = username;
    socialAccount.followers = Math.floor(Math.random() * 500) + 100; // Followers permulaan rawak (100 - 600)

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            socialAccount.avatarUrl = e.target.result; // Tukar imej ke Base64 DataURL
            saveSocialData();
            updateSocialUI();
        };
        reader.readAsDataURL(file);
    } else {
        saveSocialData();
        updateSocialUI();
    }
});

// 5. MUAT NAIK HANTARAN (POST)
btnSubmitPost.addEventListener('click', () => {
    const caption = postCaption.value.trim();
    const type = postType.value;
    const file = postFileInput.files[0];

    if (!caption) {
        alert("Sila tulis kapsyen terlebih dahulu!");
        return;
    }

    // Penambahan Followers Rawak (+50 hingga +500)
    let newFollowers = Math.floor(Math.random() * 450) + 50;
    socialAccount.followers += newFollowers;

    // Likes Rawak Mengikut Jumlah Followers
    let likes = Math.floor(Math.random() * (socialAccount.followers * 0.8)) + 10;

    // Penjanaan Komen Rawak (2 hingga 4 komen)
    let selectedComments = [];
    let numComments = Math.floor(Math.random() * 3) + 2;
    for (let i = 0; i < numComments; i++) {
        let randomComm = randomCommentsPool[Math.floor(Math.random() * randomCommentsPool.length)];
        selectedComments.push(randomComm);
    }

    function createPostObject(mediaDataUrl = "") {
        let newPost = {
            id: Date.now(),
            type: type,
            caption: caption,
            mediaUrl: mediaDataUrl,
            likes: likes,
            comments: selectedComments,
            date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        socialAccount.posts.unshift(newPost); // Tambah di paling atas feed
        saveSocialData();
        updateSocialUI();

        // Kosongkan form
        postCaption.value = '';
        postFileInput.value = '';
        alert(`Hantaran berjaya! Anda mendapat +${newFollowers} followers baharu! 🎉`);
    }

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            createPostObject(e.target.result);
        };
        reader.readAsDataURL(file);
    } else {
        createPostObject("");
    }
});

// 6. PAPARKAN FEED HANTARAN
function renderFeed() {
    socialFeed.innerHTML = '';

    if (socialAccount.posts.length === 0) {
        socialFeed.innerHTML = '<p>Belum ada hantaran. Mula muat naik sekarang!</p>';
        return;
    }

    socialAccount.posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'social-post-card';

        let mediaHTML = '';
        if (post.mediaUrl) {
            if (post.type.includes("Video")) {
                mediaHTML = `<video src="${post.mediaUrl}" controls></video>`;
            } else {
                mediaHTML = `<img src="${post.mediaUrl}" alt="Post Media" />`;
            }
        }

        let commentsHTML = post.comments.map(c => `<div class="comment-item">💬 <i>${c}</i></div>`).join('');

        card.innerHTML = `
            <div><strong>@${socialAccount.username}</strong> <small>• ${post.date}</small></div>
            <p style="margin: 5px 0;">${post.caption}</p>
            ${mediaHTML}
            <div class="post-stats">❤️ ${post.likes.toLocaleString()} Likes</div>
            <div class="post-comments">
                <strong>Komen Penyokong:</strong>
                ${commentsHTML}
            </div>
        `;

        socialFeed.appendChild(card);
    });
}

function loadGameData() {
    let savedClub = localStorage.getItem('myClubData');
    if (savedClub) {
        clubData = JSON.parse(savedClub);
    }

    let savedMarket = localStorage.getItem('myPlayerMarket');
    if (savedMarket) {
        let loadedMarket = JSON.parse(savedMarket);
        
        // Hanya ambil pemain dari localStorage JIKA ID-nya masih wujud dalam kod playerMarket asal
        let validMarket = [];
        
        playerMarket.forEach(defaultPlayer => {
            let savedPlayer = loadedMarket.find(p => p.id === defaultPlayer.id);
            if (savedPlayer) {
                // Simpan status 'bought', tapi guna maklumat (nama, harga, ovr) dari kod terkini
                defaultPlayer.bought = savedPlayer.bought;
            }
            validMarket.push(defaultPlayer);
        });

        playerMarket = validMarket;
    }
}

// Data Asas Kelab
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
    { name: "Real Madrid", ovr: 85 },
    { name: "Barcelona", ovr: 82 },
    { name: "Manchester City", ovr: 88 },
    { name: "Manchester United", ovr: 78 },
    { name: "Atletico Madrid", ovr: 80 },
    { name: "Real Mrbeast", ovr: 23 },
];

let selectedOpponent = null;

let playerMarket = [
    { id: 1, name: "Ahmad Safawi", pos: "Penyerang", ovr: 15, price: 30000, bought: false },
    { id: 2, name: "Luqman Hakim", pos: "Penyerang", ovr: 20, price: 45000, bought: false },
    { id: 3, name: "Brendan Gan", pos: "Perancang", ovr: 18, price: 40000, bought: false },
    { id: 4, name: "Dion Cools", pos: "Pertahanan", ovr: 25, price: 60000, bought: false },
    { id: 5, name: "Syihan Hazmi", pos: "Penjaga Gol", ovr: 22, price: 50000, bought: false },
    { id: 7, name: "Cristiano Ronaldo", pos: "Striker", ovr: 569, price: 6899, bought: false },
    { id: 8, name: "Iker Casillas", pos: "GK", ovr: 30000, price: 9000000, bought: false },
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
// 1. Ambil elemen DOM
// 1. Panggil Elemen DOM
// ==================== SISTEM PASAR PEMAIN (CLEAN) ====================
// ==================== PASAR PEMAIN (VERSI SELAMAT) ====================
// ==================== PASAR PEMAIN (FIXED DEFINITION) ====================
// ==================== PASAR PEMAIN (VERSI BARU) ====================
window.marketModal = document.getElementById('market-modal');
window.btnOpenMarket = document.getElementById('btn-open-market');
window.btnCloseMarket = document.getElementById('btn-close-market');
window.myMarketList = document.getElementById('player-market-list');

// 1. Fungsi Papar Senarai Pasaran
function renderMarket() {
    const listContainer = document.getElementById('player-market-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    if (typeof playerMarket !== 'undefined') {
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
                        ? `<button disabled style="background:#555; cursor:not-allowed;">Sudah Dibeli</button>` 
                        : `<button class="btn-buy-player-item" onclick="window.buyPlayer(${player.id})">Beli</button>`
                    }
                </div>
            `;
            listContainer.appendChild(item);
        });
    }
}

// 2. Fungsi Beli Pemain
window.buyPlayer = function(playerId) {
    if (typeof playerMarket === 'undefined') return;
    let player = playerMarket.find(p => p.id === playerId);
    
    if (player && !player.bought) {
        if (clubData.money >= player.price) {
            clubData.money -= player.price;
            clubData.reputation += player.ovr;
            clubData.squadSize += 1;
            player.bought = true;

            saveGameData();
            addLog(`Berjaya membeli ${player.name}! Kekuatan kelab +${player.ovr}.`);
            updateUI();
            renderMarket();
        } else {
            alert("Wang kelab tidak mencukupi!");
        }
    }
};

// 3. Kawalan Butang Buka & Tutup Modal
if (window.btnOpenMarket) {
    window.btnOpenMarket.onclick = function() {
        renderMarket();
        if (window.marketModal) window.marketModal.style.display = 'block';
    };
}

if (window.btnCloseMarket) {
    window.btnCloseMarket.onclick = function() {
        if (window.marketModal) window.marketModal.style.display = 'none';
    };
}

window.addEventListener('click', function(e) {
    if (window.marketModal && e.target === window.marketModal) {
        window.marketModal.style.display = 'none';
    }
});

const playerMarketList = document.getElementById('player-market-list');
const squadModal = document.getElementById('squad-modal');
const btnOpenSquad = document.getElementById('btn-open-squad');
const btnCloseSquad = document.getElementById('btn-close-squad');
const mySquadList = document.getElementById('my-squad-list');

// 2. KEMAS KINI UI & LOG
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

// 3. PENGURUSAN BUTANG KELAB LAWAN
function renderOpponentButtons() {
    opponentSelector.innerHTML = '';
    opponentClubs.forEach(club => {
        const btn = document.createElement('button');
        btn.className = 'btn-opponent';
        btn.textContent = `${club.name} (OVR ${club.ovr})`;
        
        btn.addEventListener('click', () => {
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

// 4. PASAR PEMAIN (MARKET)
function renderMarket() {
    // 🛑 Semakan keselamatan: Jika elemen tidak wujud di HTML, hentikan fungsi ini serta-merta
    if (!playerMarketList) return;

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

// Jadikan buyPlayer boleh dipanggil terus dari HTML
window.buyPlayer = function(playerId) {
    let player = playerMarket.find(p => p.id === playerId);
    if (player && !player.bought) {
        if (clubData.money >= player.price) {
            clubData.money -= player.price;
            clubData.reputation += player.ovr;
            clubData.squadSize += 1;
            player.bought = true;

            saveGameData();
            addLog(`Berjaya membeli ${player.name}! Kekuatan kelab +${player.ovr}.`);
            updateUI();
            renderMarket(); // Kemas kini paparan senarai pasaran
        } else {
            alert("Wang kelab tidak mencukupi!");
        }
    }
};

function sellPlayer(playerId) {
    let player = playerMarket.find(p => p.id === playerId);
    
    if (player && player.bought) {
        // Pulangkan 70% tunai daripada harga asal
        let resellValue = Math.floor(player.price * 0.7);

        // Kemas kini data kelab
        clubData.money += resellValue;
        clubData.reputation -= player.ovr;
        clubData.squadSize -= 1;
        player.bought = false; // Tandakan semula sebagai belum dibeli

        // Pastikan reputasi tidak menjadi kurang daripada nilai asas (10)
        if (clubData.reputation < 10) {
            clubData.reputation = 10;
        }

        saveGameData(); // Simpan perubahan
        addLog(`Menjual ${player.name} dengan harga $${resellValue.toLocaleString()}. OVR kelab berkurang -${player.ovr}.`);
        
        updateUI();
        renderSquad(); // Kemas kini senarai skuad
    }
}

// Kawalan Modal Skuad
btnOpenSquad.addEventListener('click', () => { 
    renderSquad(); 
    squadModal.style.display = 'block'; 
});

btnCloseSquad.addEventListener('click', () => { 
    squadModal.style.display = 'none'; 
});

window.addEventListener('click', (e) => { 
    if (e.target === squadModal) squadModal.style.display = 'none'; 
});

// Paparkan senarai pemain yang telah dibeli
function renderSquad() {
    mySquadList.innerHTML = '';
    
    // Cari semua pemain yang sudah dibeli
    let ownedPlayers = playerMarket.filter(p => p.bought === true);

    if (ownedPlayers.length === 0) {
        mySquadList.innerHTML = '<p>Anda tiada pemain dalam skuad buat masa ini.</p>';
        return;
    }

    ownedPlayers.forEach(player => {
        // Harga jual balik (70% daripada harga asal)
        let resellValue = Math.floor(player.price * 0.7);

        const item = document.createElement('div');
        item.className = 'player-card';
        item.innerHTML = `
            <div class="player-info">
                <h4>${player.name} (${player.pos})</h4>
                <p>Rating OVR: +${player.ovr} | Nilai Jualan: $${resellValue.toLocaleString()}</p>
            </div>
            <div>
                <button class="btn-sell-player" onclick="sellPlayer(${player.id})">Jual Pemain</button>
            </div>
        `;
        mySquadList.appendChild(item);
    });
}

// Naik Taraf Stadium
btnUpgradeStadium.addEventListener('click', () => {
    if (clubData.money >= clubData.stadiumUpgradeCost) {
        clubData.money -= clubData.stadiumUpgradeCost;
        clubData.stadiumCapacity += 1000;
        saveGameData();
        addLog(`Stadium dinaik taraf! Kapasiti baru: ${clubData.stadiumCapacity}.`);
        updateUI();
    } else {
        addLog(`Wang tidak mencukupi untuk naik taraf stadium!`);
    }
});

// 5. SIMULASI PERLAWANAN (DENGAN DENDA DENDA KALAH -$30)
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
            // Tambah variasi rawak kekuatan lawan (+0 hingga +15)
            let randomBoost = Math.floor(Math.random() * 15);
            let effectiveOpponentOvr = selectedOpponent.ovr + randomBoost;

            let chance = clubData.reputation / (clubData.reputation + effectiveOpponentOvr);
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

            // Hasil Tiket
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
                // KALAH: TOLAK DUIT $30
                let penalty = 50000;
                clubData.money -= penalty;
                if (clubData.money < 0) clubData.money = 0;

                liveEventsEl.innerHTML += `<p class="event-text">❌ Tewas di tangan ${selectedOpponent.name}! Duit berkurang -$${penalty}.</p>`;
                addLog(`Kalah lwn ${selectedOpponent.name} (${homeScore}-${awayScore}). Denda: -$${penalty}.`);
            }

            saveGameData(); // Simpan baki duit terkini
            updateUI();
        }
    }, 80);
});

// Gunakan sokongan klik yang selamat untuk PC & Telefon
function bindButtonClick(elementId, callback) {
    const el = document.getElementById(elementId);
    if (el) {
        el.onclick = function(e) {
            e.preventDefault();
            callback();
        };
    }
}

// Cara guna yang selamat daripada ralat 'null' atau 'undefined':
bindButtonClick('btn-open-market', () => {
    renderMarket();
    if (window.marketModal) window.marketModal.style.display = 'block';
});

bindButtonClick('btn-close-market', () => {
    if (window.marketModal) window.marketModal.style.display = 'none';
});

loadGameData();
updateUI();
renderOpponentButtons();