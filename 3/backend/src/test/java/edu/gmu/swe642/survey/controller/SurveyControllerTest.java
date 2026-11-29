/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * Tests the REST API from start to finish: creating, reading, updating and deleting a
 * survey, plus the 400 and 404 errors.
 */

package edu.gmu.swe642.survey.controller;

import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.jayway.jsonpath.JsonPath;

@SpringBootTest
@AutoConfigureMockMvc
class SurveyControllerTest {

    @Autowired
    private MockMvc mockMvc;

    private String surveyJson(String city) {
        return """
                {
                  "firstName": "John",
                  "lastName": "Smith",
                  "streetAddress": "4400 University Dr",
                  "city": "%s",
                  "state": "VA",
                  "zip": "22030",
                  "telephone": "703-555-1234",
                  "email": "jsmith@example.com",
                  "surveyDate": "2026-11-28",
                  "likedMost": ["students", "campus"],
                  "interestSource": "FRIENDS",
                  "recommendation": "VERY_LIKELY",
                  "comments": "Nice visit"
                }
                """.formatted(city);
    }

    @Test
    void createReadUpdateDelete() throws Exception {
        String body = mockMvc.perform(post("/api/surveys")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(surveyJson("Fairfax")))
                .andExpect(status().isCreated())
                .andExpect(header().exists("Location"))
                .andExpect(jsonPath("$.id").isNumber())
                .andReturn().getResponse().getContentAsString();
        Integer id = JsonPath.read(body, "$.id");

        mockMvc.perform(get("/api/surveys/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.firstName").value("John"))
                .andExpect(jsonPath("$.likedMost.length()").value(2));

        mockMvc.perform(get("/api/surveys"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].id", hasItem(id)));

        mockMvc.perform(put("/api/surveys/" + id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(surveyJson("Arlington")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.city").value("Arlington"));

        mockMvc.perform(delete("/api/surveys/" + id))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/surveys/" + id))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsInvalidSurvey() throws Exception {
        String invalid = surveyJson("Fairfax")
                .replace("\"John\"", "\"\"")
                .replace("jsmith@example.com", "not-an-email");

        mockMvc.perform(post("/api/surveys")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalid))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.firstName").value("First name is required"))
                .andExpect(jsonPath("$.errors.email").value("Email is not valid"));
    }

    @Test
    void returns404ForMissingSurvey() throws Exception {
        mockMvc.perform(get("/api/surveys/9999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("Survey 9999 not found"));
    }
}
