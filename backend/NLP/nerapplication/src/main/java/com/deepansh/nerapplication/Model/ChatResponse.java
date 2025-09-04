package com.deepansh.nerapplication.Model;

import java.util.List;
import java.util.Map;

public class ChatResponse {
    private Intent intent;
    private String message;
    private String weather;
    private String details;
    private String sentiment;
    private List<Restaurant> restaurants;
    private List<Hotel> hotels;
    private List<TouristPlace> places;
    private Map<String, Object> cityDetails;

    // Getters and Setters
    public Intent getIntent() {
        return intent;
    }

    public void setIntent(Intent intent) {
        this.intent = intent;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getWeather() {
        return weather;
    }

    public void setWeather(String weather) {
        this.weather = weather;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }

    public String getSentiment() {
        return sentiment;
    }

    public void setSentiment(String sentiment) {
        this.sentiment = sentiment;
    }

    public List<Restaurant> getRestaurants() {
        return restaurants;
    }

    public void setRestaurants(List<Restaurant> restaurants) {
        this.restaurants = restaurants;
    }

    public List<Hotel> getHotels() {
        return hotels;
    }

    public void setHotels(List<Hotel> hotels) {
        this.hotels = hotels;
    }

    public List<TouristPlace> getPlaces() {
        return places;
    }

    public void setPlaces(List<TouristPlace> places) {
        this.places = places;
    }

    public Map<String, Object> getCityDetails() { return cityDetails; }
    public void setCityDetails(Map<String, Object> cityDetails) { this.cityDetails = cityDetails; }
} 