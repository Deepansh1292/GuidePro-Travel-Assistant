package com.deepansh;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import edu.stanford.nlp.ling.CoreAnnotations;
import edu.stanford.nlp.ling.CoreLabel;
import edu.stanford.nlp.pipeline.CoreDocument;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;

public class Lemmatization {
    // Method to perform lemmatization
    public Map<String, String> lemmatizeText(String text) {
        StanfordCoreNLP stanfordCoreNLP = Pipeline.getPipeline();
        CoreDocument coreDocument = new CoreDocument(text);
        stanfordCoreNLP.annotate(coreDocument);
        List<CoreLabel> coreLabelList = coreDocument.tokens();
        
        Map<String, String> lemmas = new HashMap<>();
        for (CoreLabel coreLabel : coreLabelList) {
            String lemma = coreLabel.get(CoreAnnotations.LemmaAnnotation.class);
            lemmas.put(coreLabel.originalText(), lemma);
        }
        
        return lemmas;
    }
}
