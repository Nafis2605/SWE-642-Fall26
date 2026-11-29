/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Business logic for surveys. It sits between the controller and the repository and handles
 * creating, finding, updating and deleting.
 */

package edu.gmu.swe642.survey.service;

import java.util.HashSet;
import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import edu.gmu.swe642.survey.exception.SurveyNotFoundException;
import edu.gmu.swe642.survey.model.Survey;
import edu.gmu.swe642.survey.repository.SurveyRepository;

@Service
public class SurveyService {

    private final SurveyRepository repository;

    public SurveyService(SurveyRepository repository) {
        this.repository = repository;
    }

    public List<Survey> findAll() {
        return repository.findAll(Sort.by("id"));
    }

    public Survey findById(Long id) {
        return repository.findById(id).orElseThrow(() -> new SurveyNotFoundException(id));
    }

    @Transactional
    public Survey create(Survey survey) {
        // make sure a new row is inserted even if the client sends an id
        survey.setId(null);
        return repository.save(survey);
    }

    @Transactional
    public Survey update(Long id, Survey changes) {
        Survey survey = findById(id);
        survey.setFirstName(changes.getFirstName());
        survey.setLastName(changes.getLastName());
        survey.setStreetAddress(changes.getStreetAddress());
        survey.setCity(changes.getCity());
        survey.setState(changes.getState());
        survey.setZip(changes.getZip());
        survey.setTelephone(changes.getTelephone());
        survey.setEmail(changes.getEmail());
        survey.setSurveyDate(changes.getSurveyDate());
        survey.setLikedMost(changes.getLikedMost() == null ? new HashSet<>() : new HashSet<>(changes.getLikedMost()));
        survey.setInterestSource(changes.getInterestSource());
        survey.setRecommendation(changes.getRecommendation());
        survey.setComments(changes.getComments());
        return repository.save(survey);
    }

    @Transactional
    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new SurveyNotFoundException(id);
        }
        repository.deleteById(id);
    }
}
