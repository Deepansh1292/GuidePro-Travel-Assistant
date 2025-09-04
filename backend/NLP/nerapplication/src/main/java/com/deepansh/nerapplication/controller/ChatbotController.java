package com.deepansh.nerapplication.controller;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.deepansh.nerapplication.Model.ChatResponse;
import com.deepansh.nerapplication.Model.Hotel;
import com.deepansh.nerapplication.Model.Intent;
import com.deepansh.nerapplication.Model.Restaurant;
import com.deepansh.nerapplication.Model.TouristPlace;
import com.deepansh.nerapplication.Model.Type;
import com.deepansh.nerapplication.service.CityDetailsService;

import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.ling.CoreLabel;
import edu.stanford.nlp.pipeline.CoreDocument;
import edu.stanford.nlp.pipeline.CoreSentence;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;

@RestController
@RequestMapping("/api")
public class ChatbotController {

    @Autowired
    private StanfordCoreNLP stanfordCoreNLP;

    @Autowired
    private CityDetailsService cityDetailsService;

    @GetMapping("/response")
    public ChatResponse processMessage(@RequestParam String message) {
        // Create a CoreDocument from the input message
        CoreDocument coreDocument = new CoreDocument(message);
        stanfordCoreNLP.annotate(coreDocument);

        // Extract entities
        List<CoreLabel> coreLabels = coreDocument.tokens();
        Map<Type, List<String>> entities = extractEntities(coreLabels);

        // Analyze sentiment
        String sentiment = analyzeSentiment(coreDocument);

        // Determine intent
        Intent intent = determineIntent(message, entities, sentiment);

        // Prepare response based on intent
        return prepareResponse(intent, entities, sentiment, message);
    }

    private Map<Type, List<String>> extractEntities(List<CoreLabel> coreLabels) {
        Map<Type, List<String>> entities = new HashMap<>();
        for (Type type : Type.values()) {
            List<String> typeEntities = coreLabels.stream()
                .filter(coreLabel -> type.getName().equalsIgnoreCase(coreLabel.get(CoreAnnotations.NamedEntityTagAnnotation.class)))
                .map(CoreLabel::originalText)
                .collect(Collectors.toList());
            entities.put(type, typeEntities);
        }
        return entities;
    }

    private String analyzeSentiment(CoreDocument coreDocument) {
        List<CoreSentence> sentences = coreDocument.sentences();
        if (sentences.isEmpty()) {
            return "neutral";
        }
        
        // Get the sentiment of the first sentence
        return sentences.get(0).sentiment();
    }

    private Intent determineIntent(String message, Map<Type, List<String>> entities, String sentiment) {
        message = message.toLowerCase();
        // Check for city detail intent using keywords and NER
        if ((message.contains("about") || message.contains("information") || message.contains("details")) &&
            (entities.containsKey(Type.CITY) && !entities.get(Type.CITY).isEmpty() || message.matches(".*about [a-zA-Z ]+$") || message.matches(".*information about [a-zA-Z ]+$") || message.matches(".*details about [a-zA-Z ]+$"))) {
            return Intent.CITY_DETAIL;
        }
        if (message.contains("restaurant") || message.contains("food") || message.contains("eat")) {
            return Intent.RESTAURANT;
        } else if (message.contains("hotel") || message.contains("stay") || message.contains("accommodation")) {
            return Intent.HOTEL;
        } else if (message.contains("weather") || message.contains("temperature") || message.contains("forecast")) {
            return Intent.WEATHER;
        } else if (message.contains("place") || message.contains("visit") || message.contains("tourist") || message.contains("attraction")) {
            return Intent.TOURIST_PLACE;
        } else if (message.contains("detail") || message.contains("information") || message.contains("about")) {
            return Intent.PLACE_DETAIL;
        } else {
            return Intent.NORMAL;
        }
    }

    private ChatResponse prepareResponse(Intent intent, Map<Type, List<String>> entities, String sentiment, String message) {
        ChatResponse response = new ChatResponse();
        response.setIntent(intent);
        response.setSentiment(sentiment);
        
        // Add mock data for demonstration
        switch (intent) {
            case CITY_DETAIL:
                // Extract city name from NER or fallback to regex
                String city = null;
                if (entities.containsKey(Type.CITY) && !entities.get(Type.CITY).isEmpty()) {
                    city = entities.get(Type.CITY).get(0);
                } else {
                    city = extractCityFromMessage(message);
                }
                if (city != null && !city.isEmpty()) {
                    response.setCityDetails(cityDetailsService.getCityDetails(city));
                    response.setMessage("Here are the details for " + city + ":");
                } else {
                    response.setMessage("Sorry, I couldn't determine the city name.");
                }
                break;
            case RESTAURANT:
                response.setRestaurants(Arrays.asList(
                    new Restaurant("The Great Indian Restaurant", "Indian", 4.5),
                    new Restaurant("Pizza Palace", "Italian", 4.2),
                    new Restaurant("Sushi World", "Japanese", 4.7)
                ));
                break;
            case HOTEL:
                response.setHotels(Arrays.asList(
                    new Hotel("Grand Hotel", "5-star", 4.8),
                    new Hotel("Comfort Inn", "3-star", 4.0),
                    new Hotel("Luxury Suites", "4-star", 4.5)
                ));
                break;
            case WEATHER:
                response.setWeather("The weather is currently sunny with a temperature of 25°C");
                break;
            case TOURIST_PLACE:
                response.setPlaces(Arrays.asList(
                    new TouristPlace("Eiffel Tower", "Paris", "Iconic landmark"),
                    new TouristPlace("Statue of Liberty", "New York", "Historic monument"),
                    new TouristPlace("Taj Mahal", "Agra", "World heritage site")
                ));
                break;
            case PLACE_DETAIL:
                response.setDetails("The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower.");
                break;
            case NORMAL:
                response.setMessage("I understand you're looking for information. How can I help you?");
                break;
        }
        
        return response;
    }

    private String extractCityFromMessage(String msg) {
        // Try to extract city name after 'about', 'details about', or 'information about'
        msg = msg.toLowerCase();
        java.util.regex.Matcher matcher = java.util.regex.Pattern.compile("(?:about|details about|information about) ([a-zA-Z ]+)$").matcher(msg);
        if (matcher.find()) {
            return matcher.group(1).trim();
        }
        // Fallback: try to get the last word if message ends with a city name
        String[] words = msg.split(" ");
        if (words.length > 1) {
            return words[words.length - 1];
        }
        return null;
    }
} 