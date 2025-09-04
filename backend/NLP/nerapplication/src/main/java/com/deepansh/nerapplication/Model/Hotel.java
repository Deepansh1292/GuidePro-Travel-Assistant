package com.deepansh.nerapplication.Model;

public class Hotel {
    private String name;
    private String rating;
    private double score;

    public Hotel(String name, String rating, double score) {
        this.name = name;
        this.rating = rating;
        this.score = score;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getRating() {
        return rating;
    }

    public void setRating(String rating) {
        this.rating = rating;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }
} 