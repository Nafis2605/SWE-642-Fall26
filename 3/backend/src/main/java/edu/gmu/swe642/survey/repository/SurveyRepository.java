package edu.gmu.swe642.survey.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import edu.gmu.swe642.survey.model.Survey;

public interface SurveyRepository extends JpaRepository<Survey, Long> {
}
