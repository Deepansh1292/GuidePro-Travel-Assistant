package com.deepansh;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.deepansh.service.HotelService;
import com.deepansh.service.RestaurantService;
import com.deepansh.service.TouristPlaceService;
import com.deepansh.service.WeatherService;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "http://localhost:3000")
public class Main {
    
    @Autowired
    private WeatherService weatherService;
    
    @Autowired
    private RestaurantService restaurantService;
    
    @Autowired
    private HotelService hotelService;
    
    @Autowired
    private TouristPlaceService touristPlaceService;
    
    @PostMapping("/process")
    @CrossOrigin(origins = "http://localhost:3000")
    public ResponseEntity<Map<String, Object>> processText(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        if (text == null || text.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Text cannot be empty"));
        }

        // Process the text
        Preprocessing preprocessing = new Preprocessing();
        String processedText = preprocessing.preprocess(text);

        // Get NLP analysis results
        NER ner = new NER();
        Map<String, String> entities = ner.performNER(processedText);
        
        // Extract location from entities
        String location = extractLocation(entities, text);
        
        // Determine intent based on the text and entities
        String intent = determineIntent(text, entities);
        
        // Prepare response based on intent
        Map<String, Object> response = new HashMap<>();
        response.put("intent", intent);
        
        try {
            switch (intent.toLowerCase()) {
                case "restaurant":
                    response.put("message", "Here are some restaurant recommendations:");
                    response.put("restaurants", getRestaurants(entities, location));
                    break;
                case "hotel":
                    response.put("message", "Here are some hotel options:");
                    response.put("hotels", getHotels(entities, location));
                    break;
                case "weather":
                    response.put("message", "Here's the weather information:");
                    response.put("weather", getWeather(Map.of("LOCATION", location)));
                    break;
                case "tourist_place":
                    response.put("message", "Here are some tourist places to visit:");
                    response.put("places", getTouristPlaces(entities, location));
                    break;
                default:
                    response.put("message", "I'm not sure what you're looking for. Could you please be more specific?");
            }
        } catch (Exception e) {
            response.put("error", "Sorry, I encountered an error while processing your request.");
            response.put("details", e.getMessage());
        }
        
        return ResponseEntity.ok(response);
    }
    
    private String determineIntent(String text, Map<String, String> entities) {
        text = text.toLowerCase();
        
        // Check for weather intent first
        if (text.contains("weather") || text.contains("temperature") || text.contains("forecast") || 
            text.contains("rain") || text.contains("sunny") || text.contains("cloudy") || 
            text.contains("humidity") || text.contains("wind")) {
            return "WEATHER";
        } else if (text.contains("restaurant") || text.contains("resturant") || text.contains("restaurent") || 
                   text.contains("eat") || text.contains("food") || text.contains("dine") || 
                   text.contains("dining") || text.contains("cafe") || text.contains("cafeteria")) {
            return "RESTAURANT";
        } else if (text.contains("hotel") || text.contains("stay") || text.contains("accommodation") ||
                   text.contains("room") || text.contains("lodge") || text.contains("motel")) {
            return "HOTEL";
        } else if (text.contains("tourist") || text.contains("visit") || text.contains("attraction") || 
                   text.contains("place") || text.contains("spot") || text.contains("destination") ||
                   text.contains("sightseeing")) {
            return "TOURIST_PLACE";
        }
        
        // If location is present but no specific intent is detected, try to infer from context
        if (entities.containsKey("LOCATION")) {
            // If no specific intent is found but location is present, default to tourist places
            return "TOURIST_PLACE";
        }
        
        return "NORMAL";
    }

    private String extractLocation(Map<String, String> entities, String text) {
        // First try to find a recognized location
        for (Map.Entry<String, String> entry : entities.entrySet()) {
            if (entry.getValue().equals("LOCATION")) {
                return entry.getKey();
            }
        }
        
        // If no recognized location, try to find a city name in the text
        String[] words = text.toLowerCase().split("\\s+");
        for (String word : words) {
            if (NER.COMMON_CITIES.contains(word)) {
                return word.substring(0, 1).toUpperCase() + word.substring(1);
            }
        }
        
        return "Unknown Location";
    }

    private List<Map<String, Object>> getRestaurants(Map<String, String> entities, String fallbackCity) {
        // Use the LOCATION entity if found, otherwise use the fallbackCity (from user input)
        String location = entities.getOrDefault("LOCATION", fallbackCity);
        return restaurantService.getRestaurants(location);
    }

    private List<Map<String, Object>> getHotels(Map<String, String> entities, String fallbackCity) {
        // Use the LOCATION entity if found, otherwise use the fallbackCity (from user input)
        String location = entities.getOrDefault("LOCATION", fallbackCity);
        return hotelService.getHotels(location);
    }

    private Map<String, Object> getWeather(Map<String, String> entities) {
        String location = entities.getOrDefault("LOCATION", "Unknown Location");
        return weatherService.getWeather(location);
    }

    private List<Map<String, Object>> getTouristPlaces(Map<String, String> entities, String fallbackCity) {
        // Use the LOCATION entity if found, otherwise use the fallbackCity (from user input)
        String location = entities.getOrDefault("LOCATION", fallbackCity);
        return touristPlaceService.getTouristPlaces(location);
    }
}
