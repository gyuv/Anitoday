const container = document.getElementById('anime-container');
const searchInput = document.getElementById('search');

async function initHome() {
    const animeList = await fetchAnimeData();
    if (animeList.length > 0) {
        // Setup Hero section using the first trending anime
        const featured = animeList[0];
        document.getElementById('hero-backdrop').style.backgroundImage = `url('${featured.bannerImage || featured.coverImage.extraLarge}')`;
        document.getElementById('hero-title').innerText = featured.title.english || featured.title.romaji;
        document.getElementById('hero-desc').innerHTML = featured.description || "No description available.";
        document.getElementById('hero-watch-btn').href = `watch.html?id=${featured.id}&ep=1`;

        // Render remaining grid
        renderGrid(animeList);
    }
}

function renderGrid(list) {
    container.innerHTML = list.map(anime => {
        const title = anime.title.english || anime.title.romaji;
        return `
            <a href="watch.html?id=${anime.id}&ep=1" class="anime-card">
                <img src="${anime.coverImage.large}" alt="${title}">
                <h3>${title}</h3>
            </a>
        `;
    }).join('');
}

if (searchInput) {
    searchInput.addEventListener('input', async (e) => {
        const query = e.target.value.trim();
        if (query.length > 1) {
            const results = await searchAnimeQuery(query);
            renderGrid(results);
        } else if (query.length === 0) {
            initHome();
        }
    });
}

initHome();