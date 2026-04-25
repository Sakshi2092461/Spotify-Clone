const container = document.getElementById("jamendo-cards");

const playerImg = document.getElementById("player-img");
const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");

const sidebarImg = document.getElementById("sidebar-img");
const sidebarTitle = document.getElementById("sidebar-title");
const sidebarArtist = document.getElementById("sidebar-artist");
const sidebarSongTitle = document.getElementById("sidebar-song-title");

const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const totalTimeEl = document.getElementById("total-time");

const mainPlay = document.getElementById("main-play");

const showAllBtns = document.querySelectorAll(".show-all");
const fullView = document.getElementById("full-view");
const fullGrid = document.getElementById("full-grid");
const closeFull = document.getElementById("close-full");
const homeView = document.getElementById("home-view");

const audio = new Audio();

let songsList = [];
let bollywoodSongs = [];
let currentSong = null;
let currentCardBtn = null;
let isRepeat = false;
let recentPlayed = [];

/* =========================
   LOCAL BOLLYWOOD FOLDERS
========================= */
const bollywoodFolders = [
  {
    name: "Arijit Singh",
    image: "assests/arjit/arjit.jpg",
    songs: [
      {
        id: "arijit-1",
        name: "Tum Ho To",
        artist_name: "Arijit Singh",
        image: "assests/arjit/arjit.jpg",
        audio: "assests/arjit/song1.mp3",
        source: "local"
      },
      {
        id: "arijit-2",
        name: "Agar Tum Sath HO",
        artist_name: "Arijit Singh",
        image: "assests/arjit/arjit.jpg",
        audio: "assests/arjit/song2.mp3",
        source: "local"
      },
      {
        id: "arijit-3",
        name: "Apna Bana le piya",
        artist_name: "Arijit Singh",
        image: "assests/arjit/arjit.jpg",
        audio: "assests/arjit/song3.mp3",
        source: "local"
      },
      {
        id: "arijit-4",
        name: "Samjhawan",
        artist_name: "Arijit Singh",
        image: "assests/arjit/arjit.jpg",
        audio: "assests/arjit/song4.mp3",
        source: "local"
      },
      {
        id: "arijit-5",
        name: "Hamari Adhuri Kahani",
        artist_name: "Arijit Singh",
        image: "assests/arjit/arjit.jpg",
        audio: "assests/arjit/song5.mp3",
        source: "local"
      }
    ]
  },

  {
    name: "Shreya Ghoshal",
    image: "assests/shreya/shreya.jpg",
    songs: [
      {
        id: "shreya-1",
        name: "Chikani Chameli",
        artist_name: "Shreya Ghoshal",
        image: "assests/shreya/shreya.jpg",
        audio: "assests/shreya/song1.mp3",
        source: "local"
      },
      {
        id: "shreya-2",
        name: "Diwani Mastani",
        artist_name: "Shreya Ghoshal",
        image: "assests/shreya/shreya.jpg",
        audio: "assests/shreya/song2.mp3",
        source: "local"
      },
      {
        id: "shreya-3",
        name: "Hasi",
        artist_name: "Shreya Ghoshal",
        image: "assests/shreya/shreya.jpg",
        audio: "assests/shreya/song3.mp3",
        source: "local"
      },
      {
        id: "shreya-4",
        name: "Ve Kamaleya",
        artist_name: "Shreya Ghoshal",
        image: "assests/shreya/shreya.jpg",
        audio: "assests/shreya/song4.mp3",
        source: "local"
      },
      {
        id: "shreya-5",
        name: "Param Sundari",
        artist_name: "Shreya Ghoshal",
        image: "assests/shreya/shreya.jpg",
        audio: "assests/shreya/song5.mp3",
        source: "local"
      }
    ]
  },

  {
    name: "Lata Tai",
    image: "assests/latatai/latatai.jpg",
    songs: [
      {
        id: "latatai-1",
        name: "Ankhe khuli ho ya ho band",
        artist_name: "Lata Mangeshkar",
        image: "assests/latatai/latatai.jpg",
        audio: "assests/latatai/song1.mp3",
        source: "local"
      },
      {
        id: "latatai-2",
        name: "Dekha EK kwab ji ye silsile Huye",
        artist_name: "Lata Mangeshkar",
        image: "assests/latatai/latatai.jpg",
        audio: "assests/latatai/song2.mp3",
        source: "local"
      },
      {
        id: "latatai-3",
        name: "Diwana",
        artist_name: "Lata Mangeshkar",
        image: "assests/latatai/latatai.jpg",
        audio: "assests/latatai/song3.mp3",
        source: "local"
      },
      {
        id: "latatai-4",
        name: "Luka Chuppi",
        artist_name: "Lata Mangeshkar",
        image: "assests/latatai/latatai.jpg",
        audio: "assests/latatai/song4.mp3",
        source: "local"
      },
      {
        id: "latatai-5",
        name: "Ye Galiya Ye Chaubara",
        artist_name: "Lata Mangeshkar",
        image: "assests/latatai/latatai.jpg",
        audio: "assests/latatai/song5.mp3",
        source: "local"
      }
    ]
  },

  {
    name: "A. R. Rahman",
    image: "assests/arrahaman/ARrahaman.jpg",
    songs: [
      {
        id: "arrahaman-1",
        name: "Jay Ho",
        artist_name: "A. R. Rahman",
        image: "assests/ARrahaman/ARrahaman.jpg",
        audio: "assests/ARrahaman/song1.mp3",
        source: "local"
      },
       {
        id: "arrahaman-2",
        name: "Radha Kaise na Jale",
        artist_name: "A. R. Rahman",
        image: "assests/ARrahaman/ARrahaman.jpg",
        audio: "assests/ARrahaman/song2.mp3",
        source: "local"
      },
       {
        id: "arrahaman-3",
        name: "Mukkabala",
        artist_name: "A. R. Rahman",
        image: "assests/ARrahaman/ARrahaman.jpg",
        audio: "assests/ARrahaman/song3.mp3",
        source: "local"
      },
       {
        id: "arrahaman-4",
        name: "Baraso re",
        artist_name: "A. R. Rahman",
        image: "assests/ARrahaman/ARrahaman.jpg",
        audio: "assests/ARrahaman/song4.mp3",
        source: "local"
      },
      {
        id: "arrahaman-5",
        name: "Swadesh",
        artist_name: "A. R. Rahman",
        image: "assests/ARrahaman/ARrahaman.jpg",
        audio: "assests/ARrahaman/song5.mp3",
        source: "local"
      }
    ]
  },

  {
    name: "Dhurandhar",
    image: "assests/dhurandhar/dhurandhar.jpg",
    songs: [
      {
        id: "dhurandhar-1",
        name: "Dhurandhar Title Song",
        artist_name: "Dhurandhar",
        image: "assests/dhurandhar/dhurandhar.jpg",
        audio: "assests/dhurandhar/song1.mp3",
        source: "local"
      },
      {
        id: "dhurandhar-2",
        name: "Gahara Hua",
        artist_name: "Dhurandhar",
        image: "assests/dhurandhar/dhurandhar.jpg",
        audio: "assests/dhurandhar/song2.mp3",
        source: "local"
      },
      {
        id: "dhurandhar-3",
        name: "Ramba Ho",
        artist_name: "Dhurandhar",
        image: "assests/dhurandhar/dhurandhar.jpg",
        audio: "assests/dhurandhar/song3.mp3",
        source: "local"
      },
      {
        id: "dhurandhar-4",
        name: "Shararat",
        artist_name: "Dhurandhar",
        image: "assests/dhurandhar/dhurandhar.jpg",
        audio: "assests/dhurandhar/song4.mp3",
        source: "local"
      },
      {
        id: "dhurandhar-5",
        name: "Jaye Sajana",
        artist_name: "Dhurandhar",
        image: "assests/dhurandhar/dhurandhar.jpg",
        audio: "assests/dhurandhar/song5.mp3",
        source: "local"
      }
    ]
  }
];

function getAllSongs() {
  const localSongs = bollywoodFolders.flatMap(folder => folder.songs);
  return [...songsList, ...bollywoodSongs, ...localSongs];
}

/* =========================
   COMMON PLAY FUNCTION
========================= */
function playAnySong(song, btn = null) {
  if (!song || !song.audio) {
    console.log("No audio found:", song);
    return;
  }

  currentSong = song;

  audio.pause();
  audio.currentTime = 0;
  audio.src = song.audio;

  audio.play()
    .then(() => updateUI(true))
    .catch(err => console.log("Audio play failed:", err));

  playerImg.src = song.image;
  playerTitle.textContent = song.name;
  playerArtist.textContent = song.artist_name;

  sidebarImg.src = song.image;
  sidebarTitle.textContent = song.name;
  sidebarArtist.textContent = song.artist_name;
  sidebarSongTitle.textContent = song.name;

  document.querySelectorAll(".playpause i").forEach(i => {
    i.classList.remove("fa-circle-pause");
    i.classList.add("fa-circle-play");
  });

  if (btn) {
    const icon = btn.querySelector("i");
    icon.classList.remove("fa-circle-play");
    icon.classList.add("fa-circle-pause");
    currentCardBtn = btn;
  } else {
    currentCardBtn = null;
  }

  mainPlay.classList.remove("fa-circle-play");
  mainPlay.classList.add("fa-circle-pause");

  addToRecent(song);
  updateUI(true);
  renderCredits(song);
  updateQueueUI();
}

/* =========================
   JAMENDO PLAY
========================= */
function playSong(index, btn = null) {
  const song = songsList[index];
  playAnySong(song, btn);
}

/* =========================
   JAMENDO BOLLYWOOD PLAY
========================= */
function playFmaSong(index, btn = null) {
  const song = bollywoodSongs[index];
  playAnySong(song, btn);
}

/* =========================
   FETCH JAMENDO SONGS
========================= */
fetch("https://api.jamendo.com/v3.0/tracks/?client_id=3a0a11d8&format=json&limit=10")
  .then(res => res.json())
  .then(data => {
    songsList = (data.results || []).map(song => ({
      id: "jamendo-" + song.id,
      name: song.name,
      artist_name: song.artist_name,
      image: song.image,
      audio: song.audio,
      source: "jamendo"
    }));

    renderMainCards();
    fillOtherSections();

    recentPlayed = songsList.slice(0, 6);
    renderRecent();
    updateQueueUI();

    fetchBollywoodSongs();
    renderBollywoodFolders();
  })
  .catch(error => {
    console.log("Jamendo songs not loaded:", error);
    renderBollywoodFolders();
  });

/* =========================
   FETCH INDIAN/JAMENDO SONGS
========================= */
async function fetchBollywoodSongs() {
  try {
    const url =
      "https://api.jamendo.com/v3.0/tracks/?client_id=3a0a11d8&format=json&limit=10&search=indian";

    const res = await fetch(url);
    const data = await res.json();

    bollywoodSongs = (data.results || []).map(song => ({
      id: "bollywood-" + song.id,
      name: song.name,
      artist_name: song.artist_name,
      image: song.image || "assests/saiyara.jpg",
      audio: song.audio,
      source: "fma"
    }));

    renderBollywoodCards();
  } catch (error) {
    console.log("Bollywood songs not loaded:", error);
  }
}

/* =========================
   COMMON CARD HTML
========================= */
function createSongCard(song) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <div class="card-img-container">
      <img src="${song.image}" class="card-img">
      <div class="playpause">
        <i class="fa-solid fa-circle-play"></i>
      </div>
    </div>
    <p class="card-title">${song.name}</p>
    <p class="card-info">${song.artist_name}</p>
  `;

  return card;
}

/* =========================
   MAIN JAMENDO CARDS
========================= */
function renderMainCards() {
  if (!container) return;
  container.innerHTML = "";

  songsList.forEach((song, index) => {
    const card = createSongCard(song);
    const btn = card.querySelector(".playpause");

    btn.addEventListener("click", e => {
      e.stopPropagation();

      if (currentSong?.id === song.id && !audio.paused) {
        audio.pause();
        updateUI(false);
      } else {
        playSong(index, btn);
      }
    });

    card.addEventListener("click", () => playSong(index, btn));
    container.appendChild(card);
  });
}

/* =========================
   BOLLYWOOD / API CARDS
========================= */
function renderBollywoodCards() {
  const container = document.getElementById("bollywood");
  if (!container) return;

  container.innerHTML = "";

  bollywoodSongs.forEach((song, index) => {
    const card = createSongCard(song);
    const btn = card.querySelector(".playpause");

    btn.addEventListener("click", e => {
      e.stopPropagation();

      if (currentSong?.id === song.id && !audio.paused) {
        audio.pause();
        updateUI(false);
      } else {
        playFmaSong(index, btn);
      }
    });

    card.addEventListener("click", () => playFmaSong(index, btn));
    container.appendChild(card);
  });
}

/* =========================
   LOCAL BOLLYWOOD FOLDER CARDS
========================= */
function renderBollywoodFolders() {
  const container = document.getElementById("bollywood-folders");
  if (!container) return;

  container.innerHTML = "";

  bollywoodFolders.forEach(folder => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-img-container">
        <img src="${folder.image}" class="card-img">
        <div class="playpause">
          <i class="fa-solid fa-circle-play"></i>
        </div>
      </div>
      <p class="card-title">${folder.name}</p>
      <p class="card-info">${folder.songs.length} songs</p>
    `;

    card.addEventListener("click", () => {
      renderBollywoodSongs(folder);
    });

    container.appendChild(card);
  });
}

function renderBollywoodSongs(folder) {
  const title = document.getElementById("bollywood-songs-title");
  const container = document.getElementById("bollywood-songs");

  if (!container) return;

  if (title) title.textContent = folder.name + " Songs";

  container.innerHTML = "";

  folder.songs.forEach(song => {
    const card = createSongCard(song);
    const btn = card.querySelector(".playpause");

    btn.addEventListener("click", e => {
      e.stopPropagation();

      if (currentSong?.id === song.id && !audio.paused) {
        audio.pause();
        updateUI(false);
      } else {
        playAnySong(song, btn);
      }
    });

    card.addEventListener("click", () => playAnySong(song, btn));
    container.appendChild(card);
  });
}

/* =========================
   OTHER SECTIONS
========================= */
function fillOtherSections() {
  const sections = ["recent", "hits"];

  sections.forEach(id => {
    const sectionContainer = document.getElementById(id);
    if (!sectionContainer) return;

    sectionContainer.innerHTML = "";

    songsList.forEach((song, index) => {
      const card = createSongCard(song);
      const btn = card.querySelector(".playpause");

      btn.addEventListener("click", e => {
        e.stopPropagation();

        if (currentSong?.id === song.id && !audio.paused) {
          audio.pause();
          updateUI(false);
        } else {
          playSong(index, btn);
        }
      });

      card.addEventListener("click", () => playSong(index, btn));
      sectionContainer.appendChild(card);
    });
  });
}

/* =========================
   RECENT SECTION
========================= */
function addToRecent(song) {
  recentPlayed = recentPlayed.filter(s => s.id !== song.id);
  recentPlayed.unshift(song);
  recentPlayed = recentPlayed.slice(0, 6);
  renderRecent();
}

function renderRecent() {
  const recentContainer = document.getElementById("recently-played");
  if (!recentContainer) return;

  recentContainer.innerHTML = "";

  recentPlayed.forEach(song => {
    const card = document.createElement("div");
    card.className = "recent-card";
    card.dataset.id = song.id;

    card.innerHTML = `
      <div class="recent-img">
        <img src="${song.image}">
        <div class="recent-play">
          <i class="fa-solid fa-play"></i>
        </div>
      </div>
      <div class="recent-text">
        <p>${song.name}</p>
        <span>${song.artist_name}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      if (song.source === "local") {
        playAnySong(song);
      } else if (song.source === "fma") {
        const index = bollywoodSongs.findIndex(s => s.id === song.id);
        playFmaSong(index);
      } else {
        const index = songsList.findIndex(s => s.id === song.id);
        playSong(index);
      }
    });

    recentContainer.appendChild(card);
  });

  updateRecentIcons();
}

function updateRecentIcons() {
  document.querySelectorAll(".recent-card").forEach(card => {
    const icon = card.querySelector("i");
    const songId = card.dataset.id;

    if (currentSong && currentSong.id === songId && !audio.paused) {
      icon.classList.remove("fa-play");
      icon.classList.add("fa-pause");
      card.classList.add("active");
    } else {
      icon.classList.remove("fa-pause");
      icon.classList.add("fa-play");
      card.classList.remove("active");
    }
  });
}

/* =========================
   UI SYNC
========================= */
function updateUI(isPlaying = true) {
  mainPlay.classList.toggle("fa-circle-play", !isPlaying);
  mainPlay.classList.toggle("fa-circle-pause", isPlaying);

  if (currentCardBtn) {
    const icon = currentCardBtn.querySelector("i");
    icon.classList.toggle("fa-circle-play", !isPlaying);
    icon.classList.toggle("fa-circle-pause", isPlaying);
  }

  updateRecentIcons();
}

/* =========================
   PLAYER CONTROLS
========================= */
mainPlay.addEventListener("click", () => {
  if (!audio.src) return;

  if (audio.paused) {
    audio.play();
    updateUI(true);
  } else {
    audio.pause();
    updateUI(false);
  }
});

document.getElementById("next").onclick = () => {
  const allSongs = getAllSongs();
  if (!currentSong || allSongs.length === 0) return;

  const index = allSongs.findIndex(s => s.id === currentSong.id);
  const nextSong = allSongs[(index + 1) % allSongs.length];

  playAnySong(nextSong);
};

document.getElementById("prev").onclick = () => {
  const allSongs = getAllSongs();
  if (!currentSong || allSongs.length === 0) return;

  const index = allSongs.findIndex(s => s.id === currentSong.id);
  const prevSong = allSongs[(index - 1 + allSongs.length) % allSongs.length];

  playAnySong(prevSong);
};

document.getElementById("repeat").onclick = () => {
  isRepeat = !isRepeat;
};

audio.addEventListener("ended", () => {
  if (isRepeat && currentSong) {
    playAnySong(currentSong);
  } else {
    document.getElementById("next").click();
  }
});

/* =========================
   PROGRESS BAR
========================= */
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;

  progressBar.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

progressBar.addEventListener("input", () => {
  if (!audio.duration) return;
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

function formatTime(t) {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

/* =========================
   QUEUE UI
========================= */
function updateQueueUI() {
  const queueCard = document.querySelector(".songinfoqueue");
  if (!queueCard) return;

  const allSongs = getAllSongs();

  if (!currentSong || allSongs.length === 0) {
    queueCard.style.display = "none";
    return;
  }

  queueCard.style.display = "flex";

  const index = allSongs.findIndex(s => s.id === currentSong.id);
  const nextSong = allSongs[(index + 1) % allSongs.length];

  if (!nextSong) return;

  document.getElementById("queue-img").src = nextSong.image;
  document.getElementById("queue-title").innerText = nextSong.name;
  document.getElementById("queue-artist").innerText = nextSong.artist_name;
}

/* =========================
   CREDITS
========================= */
function renderCredits(song) {
  const creditsList = document.getElementById("credits-list");
  if (!creditsList) return;

  creditsList.innerHTML = `
    <div class="credit-item">
      <div class="credit-info">
        <a href="#">${song.artist_name}</a>
        <span>Main Artist</span>
      </div>
      <button class="follow-btn">Follow</button>
    </div>
  `;
}

/* =========================
   SCROLL EFFECT
========================= */
const tabs = document.querySelector(".category-tabs");
const maincontent = document.querySelector(".maincontent");

maincontent?.addEventListener("scroll", () => {
  tabs?.classList.toggle("scrolled", maincontent.scrollTop > 50);
});

/* =========================
   LEFT SIDEBAR COLLAPSE
========================= */
const sidebar = document.querySelector(".sidebar");
const sidebarBtn = document.querySelector(".toggle-btn");

sidebarBtn?.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});

/* =========================
   SHOW ALL VIEW
========================= */
showAllBtns.forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();

    const targetId = btn.dataset.target;
    const section = document.getElementById(targetId);
    if (!section) return;

    const title = btn.parentElement.querySelector("h2").innerText;
    document.getElementById("full-title").innerText = title;

    fullGrid.innerHTML = "";

    section.querySelectorAll(".card").forEach(card => {
      const clone = card.cloneNode(true);
      const titleText = clone.querySelector(".card-title")?.textContent;

      clone.onclick = () => {
        const song = getAllSongs().find(s => s.name === titleText);
        playAnySong(song);
      };

      fullGrid.appendChild(clone);
    });

    homeView.style.display = "none";
    fullView.classList.add("active");
  });
});

closeFull?.addEventListener("click", () => {
  fullView.classList.remove("active");
  homeView.style.display = "block";
});

/* =========================
   FOOTER LINKS
========================= */
document.querySelectorAll(".footer a").forEach(link => {
  link.addEventListener("click", () => {
    console.log("Opening:", link.textContent);
  });
});

const searchInput = document.getElementById("search-input");
const searchMessage = document.getElementById("search-message");

function searchAndPlaySong() {
  const query = searchInput.value.trim().toLowerCase();

  if (query === "") {
    searchMessage.style.display = "none";
    return;
  }

  const allSongs = getAllSongs();

  const foundSong = allSongs.find(song =>
    song.name.toLowerCase().includes(query) ||
    song.artist_name.toLowerCase().includes(query)
  );

  if (foundSong) {
    playAnySong(foundSong);

    searchMessage.textContent = `Playing: ${foundSong.name}`;
    searchMessage.style.display = "block";

    setTimeout(() => {
      searchMessage.style.display = "none";
    }, 2000);
  } else {
    searchMessage.textContent = "This song is not available. Browse songs.";
    searchMessage.style.display = "block";
  }
}

searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    searchAndPlaySong();
  }
});

const browseIcon = document.querySelector(".search-browse-icon");

browseIcon?.addEventListener("click", () => {
  const section = document.getElementById("bollywood-section");

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  // show singer cards (already created by you)
  renderBollywoodFolders();
});

document.getElementById("bollywood-songs").innerHTML = "";
document.getElementById("bollywood-songs-title").textContent = "Select a singer";

const topHomeIcon = document.querySelector(".home-icon");
const sidebarHome = document.querySelector(".sidebar-home");

function goToHomeAndHideSidebar() {
  // show home page
  homeView.style.display = "block";
  fullView.classList.remove("active");

  // scroll main content to top
  maincontent.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  // hide/collapse left sidebar
  sidebar.classList.add("collapsed");
}

topHomeIcon?.addEventListener("click", goToHomeAndHideSidebar);

sidebarHome?.addEventListener("click", e => {
  e.preventDefault();
  goToHomeAndHideSidebar();
});

document.querySelector(".sidebar-search")?.addEventListener("click", function (e) {
  e.preventDefault();

  const input = document.getElementById("search-input");

  if (input) {
    input.focus();
    input.select();
  }
});
const tabButtons = document.querySelectorAll(".tab-btn");
const podcastMessage = document.getElementById("podcast-message");
const mediumCardsSection = document.querySelector(".medium-cards");
const recentSmallSection = document.querySelector(".section-small-cards");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    tabButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const tab = button.dataset.tab;

    if (tab === "all") {
      recentSmallSection.style.display = "block";
      mediumCardsSection.style.display = "block";
      podcastMessage.style.display = "none";

      maincontent.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }

    if (tab === "music") {
      recentSmallSection.style.display = "none";
      mediumCardsSection.style.display = "block";
      podcastMessage.style.display = "none";

      document.getElementById("bollywood-section")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    if (tab === "podcast") {
      recentSmallSection.style.display = "none";
      mediumCardsSection.style.display = "none";
      podcastMessage.style.display = "block";
    }
  });
});