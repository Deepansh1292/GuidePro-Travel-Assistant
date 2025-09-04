package com.deepansh.service;
import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class CityDetailsService {
    private static final String SERP_API_KEY = "4923844b3957fd24eb44a7e4b69cf31b1bb3df227fd0797a5a8c84b7533201b9"; // <-- Replace with your actual SerpAPI key
    private static final String BASE_URL = "https://serpapi.com/search.json";

    public Map<String, Object> getCityDetails(String city) {
        try {
            String url = BASE_URL + "?engine=google&q=" + city + "+city+information&type=search&api_key=" + SERP_API_KEY;
            RestTemplate restTemplate = new RestTemplate();
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            Map<String, Object> result = new HashMap<>();

            // Try to extract Knowledge Graph info if available
            if (response != null && response.containsKey("knowledge_graph")) {
                Map<String, Object> kg = (Map<String, Object>) response.get("knowledge_graph");
                result.put("title", kg.getOrDefault("title", city));
                result.put("description", kg.getOrDefault("description", "No description available."));
                result.put("image", kg.getOrDefault("header_images", kg.get("image")));
                result.put("link", kg.getOrDefault("website", "https://www.google.com/search?q=" + city));
            } else {
                result.put("title", city);
                result.put("description", "No details found.");
                result.put("image", null);
                result.put("link", "https://www.google.com/search?q=" + city);
            }
            return result;
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Failed to fetch city details: " + e.getMessage());
            return error;
        }
    }
} 