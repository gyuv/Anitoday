document.addEventListener('DOMContentLoaded', () => {
    // 1. Simulate a "loading" state for the hero
    const heroTitle = document.getElementById('hero-title');
    heroTitle.innerText = "Loading...";

    // 2. Fast Mock Data Source (Simulating Yenime API)
    // Using a simple array to avoid network latency
    const mockAnime = [
        { id: 1, title: "Solo Leveling", img: "https://via.placeholder.com/300x450/1a1a1a/fff?text=Solo+Leveling", ep: "Ep 01", genre: "Action" },
        { id: 2, title: "Jujutsu Kaisen", img: "https://via.placeholder.com/300x450/2a2a2a/fff?text=JJK", ep: "Ep 23", genre: "Action" },
        { id: 3, title: "Demon Slayer", img: "https://via.placeholder.com/300x450/3a3a3a/fff?text=Demon+Slayer", ep: "Ep 11", genre: "Fantasy" },
        { id: 4, title: "One Piece", img: "https://via.placeholder.com/300x450/4a4a4a/fff?text=One+Piece", ep: "Ep 1100", genre: "Adventure" },
        { id: 5, title: "Chainsaw Man", img: "https://via.placeholder.com/300x450/5a5a5a/fff?text=CSM", ep: "Ep 12", genre: "Horror" },
        { id: 6, title: "Spy x Family", img: "https://via.placeholder.com/300x450/6a6a6a/fff?text=Spy+x+Family", ep: "Ep 25", genre: "Comedy" },
        { id: 7, title: "My Hero Academia", img: "https://via.placeholder.com/300x450/7a7a7a/fff?text=MHA", ep: "Ep 138", genre: "Action" },
        { id: 8, title: "Naruto", img: "https://via.placeholder.com/300x450/8a8a8a/fff?text=Naruto", ep: "Ep 720", genre: "Action" },
        { id: 9, title: "Death Note", img: "https://via.placeholder.com/300x450/9a9a9a/fff?text=Death+Note", ep: "Ep 37", genre: "Thriller" },
        { id: 10, title: "Attack on Titan", img: "https://via.placeholder.com/300x450/aaa/fff?text=AoT", ep: "Ep 87", genre: "Drama" },
        { id: 11, title: "Bleach", img: "https://via.placeholder.com/300x450/bab/fff?text=Bleach", ep: "Ep 366", genre: "Action" },
        { id: 12, title: "Fullmetal Alchemist", img: "https://via.placeholder.com/300x450/cac/fff?text=FMAB", ep: "Ep 64", genre: "Fantasy" }
    ];

    // 3. Function to render the Hero Section
    const renderHero = (anime) => {
        document.getElementById('hero-backdrop').style.backgroundImage = `url(${anime.img})`;
        document.getElementById('hero-title').innerText = anime.title;
        document.getElementById('hero-desc').innerText = `Experience the thrilling world of ${anime.title}. ${anime.genre} anime with stunning visuals.`;
        document.getElementById('hero-watch-btn').href = `watch.html?id=${anime.id}`;
    };

    // 4. Function to render the Grid (Lazy Loading)
    const renderGrid = (data) => {
        const container = document.getElementById('anime-container');
        container.innerHTML = ""; // Clear loading spinner
        
        // Limit to first 12 for speed
        const sliceData = data.slice(0, 12); 
        
        sliceData.forEach(anime => {
            const card = document.createElement('div');
            card.className = 'anime-card';
            card.innerHTML = `
                <img src="${anime.img}" alt="${anime.title}" loading="lazy">
                <div class="ep-badge">${anime.ep}</div>
                <div class="card-title">${anime.title}</div>
            `;
            // Add click event
            card.addEventListener('click', () => {
                alert(`Navigating to ${anime.title}`);
            });
            container.appendChild(card);
        });
    };

    // 5. Initialize
    const init = async () => {
        // Simulate a tiny network delay to show the "loading" state properly
        await new Promise(resolve => setTimeout(resolve, 500)); 
        
        const featured = mockAnime[0];
        renderHero(featured);
        renderGrid(mockAnime);
    };

    init();
});
