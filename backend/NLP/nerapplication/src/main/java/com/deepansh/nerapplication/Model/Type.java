package com.deepansh.nerapplication.Model;

/**
 * Enum to define various Named Entity Recognition (NER) types.
 * 
 * @author deepansh
 */
public enum Type {

    PERSON("Person"),
    CITY("City"),
    STATE_OR_PROVINCE("State_Or_Province"),
    COUNTRY("Country"),
    EMAIL("Email"),
    TITLE("Title");

    private final String type;

    Type(String type) {
        this.type = type; 
    }

    public String getName() {
        return type;
    }
}
