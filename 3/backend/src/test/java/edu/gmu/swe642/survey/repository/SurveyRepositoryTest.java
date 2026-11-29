/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Tests that surveys, including their checkbox answers, are saved and read back correctly
 * through JPA.
 */

package edu.gmu.swe642.survey.repository;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDate;
import java.util.Set;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.data.jpa.test.autoconfigure.DataJpaTest;

import edu.gmu.swe642.survey.model.InterestSource;
import edu.gmu.swe642.survey.model.Recommendation;
import edu.gmu.swe642.survey.model.Survey;
import jakarta.persistence.EntityManager;

@DataJpaTest
class SurveyRepositoryTest {

    @Autowired
    private SurveyRepository repository;

    @Autowired
    private EntityManager entityManager;

    private Survey sampleSurvey(String firstName) {
        Survey survey = new Survey();
        survey.setFirstName(firstName);
        survey.setLastName("Smith");
        survey.setStreetAddress("4400 University Dr");
        survey.setCity("Fairfax");
        survey.setState("VA");
        survey.setZip("22030");
        survey.setTelephone("703-555-1234");
        survey.setEmail("jsmith@example.com");
        survey.setSurveyDate(LocalDate.of(2026, 11, 28));
        survey.setLikedMost(Set.of("students", "campus"));
        survey.setInterestSource(InterestSource.FRIENDS);
        survey.setRecommendation(Recommendation.VERY_LIKELY);
        survey.setComments("Nice visit");
        return survey;
    }

    @Test
    void savesSurveyWithLikedOptions() {
        Survey saved = repository.save(sampleSurvey("John"));

        // clear the session so the next read really comes from the database
        entityManager.flush();
        entityManager.clear();

        Survey found = repository.findById(saved.getId()).orElseThrow();
        assertThat(found.getId()).isNotNull();
        assertThat(found.getCreatedAt()).isNotNull();
        assertThat(found.getFirstName()).isEqualTo("John");
        assertThat(found.getLikedMost()).containsExactlyInAnyOrder("students", "campus");
        assertThat(found.getRecommendation()).isEqualTo(Recommendation.VERY_LIKELY);
    }

    @Test
    void findAllReturnsEverySurvey() {
        repository.save(sampleSurvey("John"));
        repository.save(sampleSurvey("Jane"));

        assertThat(repository.findAll()).hasSize(2);
    }
}
