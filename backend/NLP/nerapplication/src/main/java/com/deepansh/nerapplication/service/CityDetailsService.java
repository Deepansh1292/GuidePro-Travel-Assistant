package com.deepansh.nerapplication.service;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class CityDetailsService {
    private static final String SERP_API_KEY = "4923844b3957fd24eb44a7e4b69cf31b1bb3df227fd0797a5a8c84b7533201b9";
    private static final String BASE_URL = "https://serpapi.com/search.json";

    public Map<String, Object> getCityDetails(String city) {
        try {
            System.out.println("Fetching city details for: " + city);
            String url = BASE_URL + "?engine=google&q=" + city + "+city+information&type=search&api_key=" + SERP_API_KEY;
            RestTemplate restTemplate = new RestTemplate();
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            System.out.println("Raw SerpAPI response: " + response);

            Map<String, Object> details = new HashMap<>();
            if (response != null && response.containsKey("knowledge_graph")) {
                Map<String, Object> kg = (Map<String, Object>) response.get("knowledge_graph");
                details.put("title", kg.getOrDefault("title", city));
                details.put("description", kg.getOrDefault("description", "No description available."));
                details.put("image", kg.getOrDefault("header_images", kg.getOrDefault("image", null)));
                details.put("link", kg.getOrDefault("website", kg.getOrDefault("link", null)));
                System.out.println("Formatted city details: " + details);
            } else {
                System.out.println("No knowledge_graph found for city: " + city);
                details.put("title", city);
                details.put("description", "No details found for this city.");
            }
            return details;
        } catch (Exception e) {
            e.printStackTrace();
            return Collections.emptyMap();
        }
    }
} 