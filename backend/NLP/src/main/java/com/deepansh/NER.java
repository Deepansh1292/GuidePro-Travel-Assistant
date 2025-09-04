package com.deepansh;

import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.ling.CoreLabel;
import edu.stanford.nlp.pipeline.CoreDocument;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;

import java.util.List;
import java.util.Set;
import java.util.HashSet;
import java.util.HashMap;
import java.util.Map;

public class NER {

    // Set of common city names to improve recognition
    public static final Set<String> COMMON_CITIES = new HashSet<>(Set.of(
        "delhi", "mumbai", "bangalore", "chennai", "kolkata", "hyderabad",
        "pune", "ahmedabad", "jaipur", "lucknow", "kanpur", "nagpur",
        "indore", "thane", "bhopal", "visakhapatnam", "patna", "vadodara"
    ));

    // Method that performs NER on the input text
    public Map<String, String> performNER(String text) {
        // Get the StanfordCoreNLP pipeline
        StanfordCoreNLP stanfordCoreNLP = Pipeline.getPipeline();

        // Create a CoreDocument with the input text
        CoreDocument coreDocument = new CoreDocument(text);

        // Annotate the document with NER
        stanfordCoreNLP.annotate(coreDocument);

        // Get the list of tokens (words) from the document
        List<CoreLabel> coreLabels = coreDocument.tokens();

        Map<String, String> namedEntities = new HashMap<>();
        
        // Iterate over each token and store the word with its named entity
        for (CoreLabel coreLabel : coreLabels) {
            String word = coreLabel.originalText().toLowerCase();
            String namedEntity = coreLabel.get(CoreAnnotations.NamedEntityTagAnnotation.class);
            
            // If the word is a known city and not already recognized as a location
            if (COMMON_CITIES.contains(word) && !namedEntity.equals("LOCATION")) {
                namedEntity = "LOCATION";
            }
            
            namedEntities.put(coreLabel.originalText(), namedEntity);
        }
        
        return namedEntities;
    }
}
