package com.deepansh.nerapplication.controller.NerController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.HashSet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.deepansh.nerapplication.Model.Type;
import com.deepansh.nerapplication.core.Pipeline;

import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.ling.CoreLabel;
import edu.stanford.nlp.pipeline.CoreDocument;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;

@RestController
@RequestMapping("/api/ner")
@CrossOrigin(origins = "*")
public class NERController {

    @Autowired
    private StanfordCoreNLP stanfordCoreNLP;

    // Set of common city names to improve recognition
    private static final Set<String> COMMON_CITIES = new HashSet<>(Set.of(
        "delhi", "mumbai", "bangalore", "chennai", "kolkata", "hyderabad",
        "pune", "ahmedabad", "jaipur", "lucknow", "kanpur", "nagpur",
        "indore", "thane", "bhopal", "visakhapatnam", "patna", "vadodara"
    ));

    @PostMapping("/extract")
    public Map<String, Object> extractEntities(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        if (text == null || text.trim().isEmpty()) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Text cannot be empty");
            return error;
        }

        try {
            // Create a CoreDocument with the input text
            CoreDocument coreDocument = new CoreDocument(text);
            
            // Annotate the document with NER
            stanfordCoreNLP.annotate(coreDocument);

            // Get the list of tokens (words) from the document
            List<CoreLabel> coreLabels = coreDocument.tokens();

            Map<String, Object> result = new HashMap<>();
            Map<String, String> namedEntities = new HashMap<>();
            Map<Type, List<String>> entitiesByType = new HashMap<>();
            
            // Iterate over each token and store the word with its named entity
            for (CoreLabel coreLabel : coreLabels) {
                String word = coreLabel.originalText();
                String namedEntity = coreLabel.get(CoreAnnotations.NamedEntityTagAnnotation.class);
                
                // If the word is a known city and not already recognized as a location
                if (COMMON_CITIES.contains(word.toLowerCase()) && !"LOCATION".equals(namedEntity)) {
                    namedEntity = "LOCATION";
                }
                
                namedEntities.put(word, namedEntity);
            }
            
            result.put("text", text);
            result.put("entities", namedEntities);
            result.put("totalEntities", namedEntities.size());
            
            return result;
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Error processing text: " + e.getMessage());
            return error;
        }
    }

    @PostMapping("/analyze")
    public Map<String, Object> analyzeText(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        if (text == null || text.trim().isEmpty()) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Text cannot be empty");
            return error;
        }

        try {
            // Create a CoreDocument with the input text
            CoreDocument coreDocument = new CoreDocument(text);
            
            // Annotate the document with NER
            stanfordCoreNLP.annotate(coreDocument);

            // Get the list of tokens (words) from the document
            List<CoreLabel> coreLabels = coreDocument.tokens();

            Map<String, Object> result = new HashMap<>();
            Map<String, String> namedEntities = new HashMap<>();
            Map<String, Integer> entityCounts = new HashMap<>();
            
            // Iterate over each token and store the word with its named entity
            for (CoreLabel coreLabel : coreLabels) {
                String word = coreLabel.originalText();
                String namedEntity = coreLabel.get(CoreAnnotations.NamedEntityTagAnnotation.class);
                
                // If the word is a known city and not already recognized as a location
                if (COMMON_CITIES.contains(word.toLowerCase()) && !"LOCATION".equals(namedEntity)) {
                    namedEntity = "LOCATION";
                }
                
                namedEntities.put(word, namedEntity);
                
                // Count entities by type
                if (namedEntity != null && !namedEntity.equals("O")) {
                    entityCounts.put(namedEntity, entityCounts.getOrDefault(namedEntity, 0) + 1);
                }
            }
            
            result.put("text", text);
            result.put("entities", namedEntities);
            result.put("entityCounts", entityCounts);
            result.put("totalTokens", coreLabels.size());
            result.put("totalEntities", namedEntities.size());
            
            return result;
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Error processing text: " + e.getMessage());
            return error;
        }
    }

    @PostMapping("/cities")
    public Map<String, Object> extractCities(@RequestBody Map<String, String> request) {
        String text = request.get("text");
        if (text == null || text.trim().isEmpty()) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Text cannot be empty");
            return error;
        }

        try {
            // Create a CoreDocument with the input text
            CoreDocument coreDocument = new CoreDocument(text);
            
            // Annotate the document with NER
            stanfordCoreNLP.annotate(coreDocument);

            // Get the list of tokens (words) from the document
            List<CoreLabel> coreLabels = coreDocument.tokens();

            Map<String, Object> result = new HashMap<>();
            Map<String, String> cities = new HashMap<>();
            
            // Extract only cities/locations
            for (CoreLabel coreLabel : coreLabels) {
                String word = coreLabel.originalText();
                String namedEntity = coreLabel.get(CoreAnnotations.NamedEntityTagAnnotation.class);
                
                // Check if it's a location or known city
                if ("LOCATION".equals(namedEntity) || COMMON_CITIES.contains(word.toLowerCase())) {
                    cities.put(word, "CITY");
                }
            }
            
            result.put("text", text);
            result.put("cities", cities);
            result.put("totalCities", cities.size());
            
            return result;
            
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("error", "Error processing text: " + e.getMessage());
            return error;
        }
    }
} 