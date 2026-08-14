// Mock Data to match Yenime structure
const animeData = [
    { title: "Solo Leveling", img: "https://via.placeholder.com/200x300", ep: "Ep 01", genre: "Action" },
    { title: "Jujutsu Kaisen", img: "https://via.placeholder.com/200x300", ep: "Ep 23", genre: "Action" },
    { title: "Demon Slayer", img: "https://via.placeholder.com/200x300", ep: "Ep 11", genre: "Fantasy" },
    // Add more items...
];

const container = document.getElementById('anime-container');

animeData.forEach(anime => {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.innerHTML = `
        <img src="${anime.img}" alt="${anime.title}">
        <div class="ep-badge">${anime.ep}</div>
        <div class="card-title">${anime.title}</div>
    `;
    container.appendChild(card);
});

// Hero Loader
document.getElementById('hero-title').innerText = animeData[0].title;
document.getElementById('hero-desc').innerText = "High quality action and stunning visuals...";
