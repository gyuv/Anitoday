const urlParams = new URLSearchParams(window.location.search);
const animeId = urlParams.get('id');

async function fetchAnimeDetails(id) {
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
            streamingEpisodes {
                title
                url
                site
            }
        }
    }`;

    try {
        const response = await fetch('https://graphql.anilist.co', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ query, variables: { id: parseInt(id) } })
        });
        const data = await response.json();
        return data.data.Media;
    } catch (error) {
        console.error("Error loading anime details:", error);
        return null;
    }
}

async function loadWatchPage() {
    if (!animeId) {
        document.getElementById('anime-title').innerText = "No Anime Selected";
        return;
    }

    const anime = await fetchAnimeDetails(animeId);
    if (!anime) return;

    const title = anime.title.english || anime.title.romaji;
    document.getElementById('anime-title').innerText = title;
    document.getElementById('anime-description').innerHTML = anime.description || "No synopsis available.";
    document.title = `Watch ${title} - Anitoday`;

    const episodesContainer = document.getElementById('episodes-container');
    const totalEpisodes = anime.episodes || 12; // Fallback if total episodes is null

    let episodesHTML = '';
    for (let i = 1; i <= totalEpisodes; i++) {
        episodesHTML += `<button class="episode-btn" onclick="playEpisode(${i})">Episode ${i}</button>`;
    }
    episodesContainer.innerHTML = episodesHTML;
}

window.playEpisode = function(epNum) {
    const player = document.querySelector('.video-player');
    player.innerHTML = `
        <div style="display:flex; align-items:center; justify-content:center; width:100%; height:100%; background:#111; color:#fff; font-weight:bold;">
            Playing Episode ${epNum} (Stream Player Simulation)
        </div>
    `;
};

loadWatchPage();