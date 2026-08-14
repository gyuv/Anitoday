async function loadAnime() {
    const container = document.getElementById('anime-container');
    const animeList = await fetchTrending();
    container.innerHTML = animeList.map(anime => `
        <div class="anime-card">
            <img src="${anime.coverImage.large}" alt="${anime.title.romaji}">
            <h3>${anime.title.romaji}</h3>
        </div>
    `).join('');
}
loadAnime();