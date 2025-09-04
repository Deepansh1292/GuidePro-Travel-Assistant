package com.deepansh;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import edu.stanford.nlp.pipeline.CoreDocument;
import edu.stanford.nlp.pipeline.CoreSentence;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;

public class SentimentAnalysis {

    // Method to analyze sentiment of the input text
    public Map<String, String> analyzeSentiment(String text) {
        // Get the StanfordCoreNLP pipeline from the Pipeline class
        StanfordCoreNLP stanfordCoreNLP = Pipeline.getPipeline();

        // Create a CoreDocument with the input text
        CoreDocument coreDocument = new CoreDocument(text);

        // Annotate the document with the pipeline
        stanfordCoreNLP.annotate(coreDocument);

        // Get the list of sentences in the document
        List<CoreSentence> sentences = coreDocument.sentences();

        Map<String, String> sentimentResults = new HashMap<>();
        // Iterate through the sentences and store each sentiment and sentence
        for (CoreSentence sentence : sentences) {
            String sentiment = sentence.sentiment();
            sentimentResults.put(sentence.text(), sentiment);
        }
        
        return sentimentResults;
    }
}
