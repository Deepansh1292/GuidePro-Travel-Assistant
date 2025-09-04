package com.deepansh.nerapplication.core;

import java.util.Properties;
import edu.stanford.nlp.pipeline.StanfordCoreNLP;
import org.springframework.stereotype.Service;

/**
 * Pipeline class to create and manage StanfordCoreNLP instance
 * 
 * @author deepansh
 */

// Making the class service so that the NERController can use the Object
@Service
public class Pipeline {

    private static Properties properties;
    private static String propertiesName = "tokenize, ssplit, pos, lemma, ner";
    private StanfordCoreNLP stanfordCoreNLP;

    // Private constructor to prevent instantiation
    private Pipeline() {}

    // Static block to initialize properties
    static {
        properties = new Properties();
        properties.setProperty("annotators", propertiesName);
    }

    // Singleton method to get the instance of StanfordCoreNLP
    public StanfordCoreNLP getInstance() {
        if (stanfordCoreNLP == null) {
            stanfordCoreNLP = new StanfordCoreNLP(properties);
        }
        return stanfordCoreNLP;
    }
} 