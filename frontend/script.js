let gamesData = [];

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  loadGames();
});

async function loadGames() {
  try {
    const res = await fetch("http://127.0.0.1:8000/games");
    gamesData = await res.json();

    initCarousel();
    populateExplore();
   
  } catch (err) {
    console.error("Failed to load games.json", err);
  }
}


/* --- NAVIGATION --- */
function setupNavigation() {
  const btns = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page");

  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;

      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      pages.forEach(p => {
        p.classList.remove("active-page");
        p.classList.add("hidden");
        if (p.id === target) {
          p.classList.remove("hidden");
          setTimeout(() => p.classList.add("active-page"), 50);
        }
      });
    });
  });
}

/* --- CAROUSEL --- */
function initCarousel() {
  const list = document.getElementById("carouselList");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let items = [...gamesData];

  function render() {
    list.innerHTML = "";

    items.forEach(game => {
      const el = document.createElement("div");
      el.className = "game-card";

      el.innerHTML = `
        <img src="${game.img}" class="card-img">
        <div class="card-content">
          <h3 class="card-title">${game.title}</h3>
          <p class="card-stats">Plays: ${game.plays} • Likes: ${game.likes}</p>
          <button class="play-action" onclick="playGame('${game.id}','${game.gameUrl}')">

            PLAY NOW
          </button>
        </div>
      `;

      list.appendChild(el);
    });

    updateStyles();
  }

  function updateStyles() {
    const cards = list.querySelectorAll(".game-card");

    cards.forEach((card, i) => {
      card.className = "game-card";

      if (i === 0) card.classList.add("active");

      card.style.transform =
        i === 0 ? "scale(1)" :
        i === 1 ? "translateX(240px) scale(.85)" :
        i === cards.length - 1 ? "translateX(-240px) scale(.85)" :
        "translateZ(-500px)";

      card.style.opacity = i > 2 ? 0 : 1;
    });
  }

  render();

  nextBtn.onclick = () => {
    items.push(items.shift());
    render();
  };

  prevBtn.onclick = () => {
    items.unshift(items.pop());
    render();
  };
}

/* --- EXPLORE --- */
function populateExplore() {
  const trending = document.getElementById("trendingRow");

  if (!trending) return;

  trending.innerHTML = gamesData.map(g => `
    <div class="explore-card" onclick="likeGame('${g.id}')">

      <img src="${g.img}" class="explore-img">
      <div class="explore-info">
        <div class="explore-title">${g.title}</div>
        <div class="explore-meta">${g.likes} likes</div>
      </div>
    </div>
  `).join("");
}




function openScrollPage() {
  window.location.href = "scroll.html";
}

async function playGame(id, url) {
  // tell backend someone played
  await fetch(`http://127.0.0.1:8000/play/${id}`, {
    method: "POST"
  });

  // open game directly (frontend)
  window.location.href = url;
}
async function likeGame(id) {
  await fetch(`http://127.0.0.1:8000/like/${id}`, {
    method: "POST"
  });

  location.reload();
}
