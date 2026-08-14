const urlParams = new URLSearchParams(window.location.search);
const animeId = urlParams.get('id');
const currentEp = urlParams.get('ep') || 1;

async function fetchDetails(id) {
    const query = `
    query ($id: Int) {
        Media(id: $id, type: ANIME) {
            id
            title {
                romaji
                english
            }
            description
            episodes
            seasonYear
            genres
        }
    }`;

    const response = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ query, variables: { id: parseInt(id) } })
    });
    const data = await response.json();
    return data.data.Media;
}

async function initWatch() {
    if (!animeId) return;
    const anime = await fetchDetails(animeId);
    if (!anime) return;

    const title = anime.title.english || anime.title.romaji;
    document.getElementById('watch-title').innerText = title;
    document.getElementById('watch-desc').innerHTML = anime.description || "No description available.";
    document.getElementById('watch-meta').innerHTML = `
        <span>${anime.seasonYear || 'N/A'}</span>
        <span>${anime.genres ? anime.genres.join(', ') : ''}</span>
    `;
    document.title = `Watch ${title} - Ep ${currentEp} - Anitoday`;

    // Embed functional player using open multi-embed sources (e.g., VidSrc / Consumet standard player structures)
    // Using standard embed endpoint framework that securely loads anime streams based on ID
    const iframe = document.getElementById('anime-iframe');
    iframe.src = `https://vidsrc.to/embed/anime/${animeId}/${currentEp}`;

    // Render Episode list
    const totalEps = anime.episodes || 24;
    const epContainer = document.getElementById('episodes-container');
    let html = '';
    for (let i = 1; i <= totalEps; i++) {
        const activeClass = i == currentEp ? 'active' : '';
        html += `<a href="watch.html?id=${animeId}&ep=${i}" class="episode-btn ${activeClass}">${i}</a>`;
    }
    epContainer.innerHTML = html;
}

initWatch();