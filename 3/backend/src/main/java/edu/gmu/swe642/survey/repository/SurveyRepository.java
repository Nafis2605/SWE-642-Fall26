/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Database access for surveys. Spring Data JPA gives us save, find and delete without
 * writing any SQL.
 */

package edu.gmu.swe642.survey.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import edu.gmu.swe642.survey.model.Survey;

public interface SurveyRepository extends JpaRepository<Survey, Long> {
}
