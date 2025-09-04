const API_BASE_URL = 'http://localhost:8080/api';

export const fetchRestaurants = async (cityName) => {
    try {
        const response = await fetch(`${API_BASE_URL}/restaurants?city=${encodeURIComponent(cityName)}`);
        if (!response.ok) {
            const errorData = await response.json();
            console.error('Server error:', errorData);
            throw new Error(errorData.error || 'Failed to fetch restaurants');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching restaurants:", error);
        throw error;
    }
}; 