package edu.gmu.swe642.survey.exception;

public class SurveyNotFoundException extends RuntimeException {

    public SurveyNotFoundException(Long id) {
        super("Survey " + id + " not found");
    }
}
