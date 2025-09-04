const axios = require('axios');

const SERP_API_KEY = process.env.SERP_API_KEY || "4923844b3957fd24eb44a7e4b69cf31b1bb3df227fd0797a5a8c84b7533201b9";

async function fetchRestaurantsFromSerpApi(cityName) {
    const url = "https://serpapi.com/search.json";
    const params = {
        engine: "google_maps",
        q: `restaurants in ${cityName}`,
        type: "search",
        api_key: SERP_API_KEY
    };
    try {
        const response = await axios.get(url, { params });
        const data = response.data;
        if (data.local_results) {
            return data.local_results.slice(0, 10).map(restaurant => ({
                name: restaurant.title || "N/A",
                address: restaurant.address || "N/A",
                rating: restaurant.rating || "N/A",
                reviews: restaurant.reviews || "N/A"
            }));
        } else {
            return [];
        }
    } catch (error) {
        console.error('Error fetching from SerpApi:', error.message);
        return [];
    }
}

module.exports = { fetchRestaurantsFromSerpApi }; 