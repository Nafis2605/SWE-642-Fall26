/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * REST controller for surveys. It handles the create, read, update and delete requests under
 * /api/surveys.
 */

package edu.gmu.swe642.survey.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import edu.gmu.swe642.survey.model.Survey;
import edu.gmu.swe642.survey.service.SurveyService;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/surveys")
public class SurveyController {

    private final SurveyService service;

    public SurveyController(SurveyService service) {
        this.service = service;
    }

    @GetMapping
    public List<Survey> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public Survey getOne(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ResponseEntity<Survey> create(@Valid @RequestBody Survey survey) {
        Survey saved = service.create(survey);
        return ResponseEntity.created(URI.create("/api/surveys/" + saved.getId())).body(saved);
    }

    @PutMapping("/{id}")
    public Survey update(@PathVariable Long id, @Valid @RequestBody Survey survey) {
        return service.update(id, survey);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
