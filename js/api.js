const API_URL = 'https://graphql.anilist.co';

async function fetchTrendingAnime() {
    const query = `
    query {
        Page(page: 1, perPage: 16) {
            media(type: ANIME, sort: TRENDING_DESC) {
                id
                title {
                    romaji
                    english
                }
                coverImage {
                    large
                }
                description
                episodes
            }
        }
    }`;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ query })
        });
        const data = await response.json();
        return data.data.Page.media;
    } catch (error) {
        console.error("Error fetching data:", error);
        return [];
    }
}

async function searchAnime(searchQuery) {
    const query = `
    query ($search: String) {
        Page(page: 1, perPage: 16) {
            media(type: ANIME, search: $search, sort: TRENDING_DESC) {
                id
                title {
                    romaji
                    english
                }
                coverImage {
                    large
                }
                description
                episodes
            }
        }
    }`;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({ query, variables: { search: searchQuery } })
        });
        const data = await response.json();
        return data.data.Page.media;
    } catch (error) {
        console.error("Error searching data:", error);
        return [];
    }
}