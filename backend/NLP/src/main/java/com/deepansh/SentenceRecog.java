package com.deepansh;

import java.util.ArrayList;
import java.util.List;

import edu.stanford.nlp.pipeline.CoreDocument;
import edu.stanford.nlp.pipeline.CoreSentence;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;

public class SentenceRecog {
    // Method to perform sentence recognition
    public List<String> sentenceRecognition(String text) {
        StanfordCoreNLP stanfordCoreNLP = Pipeline.getPipeline();
        CoreDocument coreDocument = new CoreDocument(text);
        stanfordCoreNLP.annotate(coreDocument);
        List<CoreSentence> sentences = coreDocument.sentences();
        
        List<String> sentenceList = new ArrayList<>();
        for (CoreSentence sentence : sentences) {
            sentenceList.add(sentence.toString());
        }
        
        return sentenceList;
    }
}
