package com.deepansh.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

@Configuration
@PropertySource("classpath:application.properties")
public class ApiConfig {
    
    @Value("${weather.api.key}")
    private String weatherApiKey;
    
    @Value("${weather.api.url}")
    private String weatherApiUrl;
    
    @Value("${restaurant.api.key}")
    private String restaurantApiKey;
    
    @Value("${restaurant.api.url}")
    private String restaurantApiUrl;
    
    @Value("${hotel.api.key}")
    private String hotelApiKey;
    
    @Value("${hotel.api.url}")
    private String hotelApiUrl;
    
    @Value("${places.api.key}")
    private String placesApiKey;
    
    @Value("${places.api.url}")
    private String placesApiUrl;

    // Getters
    public String getWeatherApiKey() { return weatherApiKey; }
    public String getWeatherApiUrl() { return weatherApiUrl; }
    public String getRestaurantApiKey() { return restaurantApiKey; }
    public String getRestaurantApiUrl() { return restaurantApiUrl; }
    public String getHotelApiKey() { return hotelApiKey; }
    public String getHotelApiUrl() { return hotelApiUrl; }
    public String getPlacesApiKey() { return placesApiKey; }
    public String getPlacesApiUrl() { return placesApiUrl; }
} 