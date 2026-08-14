const container = document.getElementById('anime-container');
const searchInput = document.getElementById('search');

async function renderGrid(animeList) {
    if (!animeList || animeList.length === 0) {
        container.innerHTML = '<p style="color:#777;">No anime found.</p>';
        return;
    }
    
    container.innerHTML = animeList.map(anime => {
        const title = anime.title.english || anime.title.romaji;
        return `
            <a href="watch.html?id=${anime.id}" class="anime-card">
                <img src="${anime.coverImage.large}" alt="${title}">
                <h3>${title}</h3>
            </a>
        `;
    }).join('');
}

async function init() {
    const trending = await fetchTrendingAnime();
    renderGrid(trending);
}

searchInput.addEventListener('input', async (e) => {
    const query = e.target.value.trim();
    if (query.length > 2) {
        const results = await searchAnime(query);
        renderGrid(results);
    } else if (query.length === 0) {
        init();
    }
});

init();