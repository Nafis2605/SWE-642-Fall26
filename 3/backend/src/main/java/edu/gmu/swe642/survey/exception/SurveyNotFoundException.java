/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Thrown when someone asks for a survey id that doesn't exist. The error handler turns it
 * into a 404 response.
 */

package edu.gmu.swe642.survey.exception;

public class SurveyNotFoundException extends RuntimeException {

    public SurveyNotFoundException(Long id) {
        super("Survey " + id + " not found");
    }
}
