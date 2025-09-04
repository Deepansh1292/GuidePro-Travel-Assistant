package com.deepansh.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class WeatherService {
    private static final String API_KEY = "ec995a56bc555cbcdfd392f33705e66e"; // Replace with your OpenWeatherMap API key
    private static final String BASE_URL = "http://api.openweathermap.org/data/2.5/weather";
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    public WeatherService() {
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }
    
    public Map<String, Object> getWeather(String location) {
        try {
            // Format location name - capitalize first letter of each word
            String formattedLocation = formatLocationName(location);
            
            // Log the location being sent to API
            System.out.println("Location being sent to API: " + formattedLocation);
            
            String url = String.format("%s?q=%s,IN&appid=%s&units=metric", 
                BASE_URL, formattedLocation, API_KEY);
            
            // Log the full URL being called
            System.out.println("API URL: " + url);
            
            String response = restTemplate.getForObject(url, String.class);
            
            // Log the API response
            System.out.println("API Response: " + response);
            
            @SuppressWarnings("unchecked")
            Map<String, Object> weatherData = objectMapper.readValue(response, Map.class);
            
            // Extract main weather data
            @SuppressWarnings("unchecked")
            Map<String, Object> mainData = (Map<String, Object>) weatherData.get("main");
            
            // Extract weather conditions
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> weatherList = (List<Map<String, Object>>) weatherData.get("weather");
            Map<String, Object> weatherCondition = weatherList.get(0);
            
            // Extract wind data
            @SuppressWarnings("unchecked")
            Map<String, Object> windData = (Map<String, Object>) weatherData.get("wind");
            
            // Extract sys data
            @SuppressWarnings("unchecked")
            Map<String, Object> sysData = (Map<String, Object>) weatherData.get("sys");
            
            // Safely convert numeric values
            Number windDeg = (Number) windData.get("deg");
            Number windSpeed = (Number) windData.get("speed");
            Number visibility = (Number) weatherData.get("visibility");
            Number temp = (Number) mainData.get("temp");
            Number feelsLike = (Number) mainData.get("feels_like");
            Number humidity = (Number) mainData.get("humidity");
            Number sunrise = (Number) sysData.get("sunrise");
            Number sunset = (Number) sysData.get("sunset");
            
            Map<String, Object> weather = new HashMap<>();
            // Match frontend property names
            weather.put("location_name", weatherData.get("name"));
            weather.put("region", "India");
            weather.put("country", "IN");
            weather.put("condition_text", weatherCondition.get("description"));
            weather.put("temp_c", temp.doubleValue());
            weather.put("feelslike_c", feelsLike.doubleValue());
            weather.put("humidity", humidity.intValue());
            weather.put("wind_dir", getWindDirection(windDeg.doubleValue()));
            weather.put("wind_kph", convertMpsToKph(windSpeed.doubleValue()));
            weather.put("vis_km", convertMetersToKm(visibility.intValue()));
            weather.put("precip_mm", 0); // Not available in current weather API
            weather.put("uv", 5); // Not available in current weather API
            weather.put("pm2_5", 45); // Not available in current weather API
            weather.put("air_quality_status", "moderate");
            weather.put("time_of_day", getTimeOfDay(sunrise.longValue(), sunset.longValue()));
            weather.put("activity_suggestion", "outdoors");
            
            // Log the processed weather data
            System.out.println("Processed Weather Data: " + weather);
            
            return weather;
        } catch (HttpClientErrorException e) {
            System.out.println("API Error: " + e.getMessage());
            System.out.println("Response Body: " + e.getResponseBodyAsString());
            if (e.getStatusCode().value() == 404) {
                Map<String, Object> error = new HashMap<>();
                error.put("error", "Location not found. Please try with a valid city name.");
                return error;
            }
            return getDummyWeather(location);
        } catch (Exception e) {
            System.out.println("General Error: " + e.getMessage());
            e.printStackTrace();
            return getDummyWeather(location);
        }
    }

    private String getWindDirection(double degrees) {
        String[] directions = {"N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"};
        int index = (int) ((degrees + 11.25) / 22.5) % 16;
        return directions[index];
    }

    private double convertMpsToKph(double mps) {
        return mps * 3.6;
    }

    private double convertMetersToKm(int meters) {
        return meters / 1000.0;
    }

    private String getTimeOfDay(long sunrise, long sunset) {
        long currentTime = System.currentTimeMillis() / 1000;
        return (currentTime > sunrise && currentTime < sunset) ? "day" : "evening";
    }

    private String formatLocationName(String location) {
        if (location == null || location.trim().isEmpty()) {
            return "Unknown";
        }
        
        // Remove any extra spaces and split by space
        String[] words = location.trim().split("\\s+");
        StringBuilder formatted = new StringBuilder();
        
        for (String word : words) {
            if (!word.isEmpty()) {
                formatted.append(Character.toUpperCase(word.charAt(0)))
                        .append(word.substring(1).toLowerCase())
                        .append(" ");
            }
        }
        
        return formatted.toString().trim();
    }

    private Map<String, Object> getDummyWeather(String location) {
        Map<String, Object> weather = new HashMap<>();
        weather.put("location_name", location);
        weather.put("region", "Unknown Region");
        weather.put("country", "Unknown Country");
        weather.put("condition_text", "Sunny");
        weather.put("temp_c", 72);
        weather.put("feelslike_c", 75);
        weather.put("humidity", 65);
        weather.put("wind_dir", "N");
        weather.put("wind_kph", 8);
        weather.put("vis_km", 10);
        weather.put("precip_mm", 0);
        weather.put("uv", 5);
        weather.put("pm2_5", 45);
        weather.put("air_quality_status", "moderate");
        weather.put("time_of_day", "day");
        weather.put("activity_suggestion", "outdoors");
        return weather;
    }

    private String[] getForecast(String location) {
        // This would be implemented using OpenWeatherMap's forecast API
        // For now, returning dummy forecast
        return new String[]{
            "Today: Sunny, 72°F",
            "Tomorrow: Partly Cloudy, 68°F",
            "Day After: Rainy, 62°F"
        };
    }
} 