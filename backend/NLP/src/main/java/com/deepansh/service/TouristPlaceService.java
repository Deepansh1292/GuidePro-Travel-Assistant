package com.deepansh.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class TouristPlaceService {
    private static final String SERP_API_KEY = "4923844b3957fd24eb44a7e4b69cf31b1bb3df227fd0797a5a8c84b7533201b9";
    private static final String BASE_URL = "https://serpapi.com/search.json";

    public List<Map<String, Object>> getTouristPlaces(String city) {
        try {
            System.out.println("Fetching tourist places for city: " + city);
            String url = BASE_URL + "?engine=google_maps&q=tourist+attractions+in+" + city + "&type=search&api_key=" + SERP_API_KEY;
            RestTemplate restTemplate = new RestTemplate();
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);

            List<Map<String, Object>> results = new ArrayList<>();
            if (response != null && response.containsKey("local_results")) {
                List<Map<String, Object>> localResults = (List<Map<String, Object>>) response.get("local_results");
                for (Map<String, Object> place : localResults.subList(0, Math.min(10, localResults.size()))) {
                    Map<String, Object> formatted = new HashMap<>();
                    formatted.put("name", place.getOrDefault("title", "N/A"));
                    formatted.put("address", place.getOrDefault("address", "N/A"));
                    formatted.put("rating", place.getOrDefault("rating", "N/A"));
                    formatted.put("reviews", place.getOrDefault("reviews", "N/A"));
                    results.add(formatted);
                }
                System.out.println("Fetched tourist places: " + results);
            } else {
                System.out.println("No tourist places found for city: " + city);
            }
            return results;
        } catch (Exception e) {
            e.printStackTrace();
            return Collections.emptyList();
        }
    }
} 