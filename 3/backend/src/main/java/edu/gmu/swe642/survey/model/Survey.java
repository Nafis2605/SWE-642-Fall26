/*
 * Author: Fahim Arsad Nafis
 * Link: https://www.linkedin.com/in/fahim-arsad/
 * SWE 642 - Assignment 3
 *
 * The survey entity. JPA saves it in the surveys table, and the rules on each field check
 * the data sent to the API.
 */

package edu.gmu.swe642.survey.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

@Entity
@Table(name = "surveys")
public class Survey {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "First name is required")
    @Column(nullable = false)
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Column(nullable = false)
    private String lastName;

    @NotBlank(message = "Street address is required")
    @Column(nullable = false)
    private String streetAddress;

    @NotBlank(message = "City is required")
    @Column(nullable = false)
    private String city;

    @NotBlank(message = "State is required")
    @Pattern(regexp = "[A-Za-z]{2}", message = "State must be 2 letters, like VA")
    @Column(nullable = false, length = 2)
    private String state;

    @NotBlank(message = "Zip is required")
    @Pattern(regexp = "\\d{5}(-\\d{4})?", message = "Zip must be 5 digits, like 22030")
    @Column(nullable = false, length = 10)
    private String zip;

    @NotBlank(message = "Telephone is required")
    @Pattern(regexp = "\\d{3}-\\d{3}-\\d{4}", message = "Telephone must look like 703-555-1234")
    @Column(nullable = false, length = 20)
    private String telephone;

    @NotBlank(message = "Email is required")
    @Email(message = "Email is not valid")
    @Column(nullable = false)
    private String email;

    @NotNull(message = "Survey date is required")
    @Column(nullable = false)
    private LocalDate surveyDate;

    // the checked boxes go in their own table, one row per option
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "survey_liked_most", joinColumns = @JoinColumn(name = "survey_id"))
    @Column(name = "option_name")
    private Set<String> likedMost = new HashSet<>();

    @Enumerated(EnumType.STRING)
    private InterestSource interestSource;

    @Enumerated(EnumType.STRING)
    private Recommendation recommendation;

    @Column(length = 2000)
    private String comments;

    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getStreetAddress() {
        return streetAddress;
    }

    public void setStreetAddress(String streetAddress) {
        this.streetAddress = streetAddress;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getZip() {
        return zip;
    }

    public void setZip(String zip) {
        this.zip = zip;
    }

    public String getTelephone() {
        return telephone;
    }

    public void setTelephone(String telephone) {
        this.telephone = telephone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public LocalDate getSurveyDate() {
        return surveyDate;
    }

    public void setSurveyDate(LocalDate surveyDate) {
        this.surveyDate = surveyDate;
    }

    public Set<String> getLikedMost() {
        return likedMost;
    }

    public void setLikedMost(Set<String> likedMost) {
        this.likedMost = likedMost;
    }

    public InterestSource getInterestSource() {
        return interestSource;
    }

    public void setInterestSource(InterestSource interestSource) {
        this.interestSource = interestSource;
    }

    public Recommendation getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(Recommendation recommendation) {
        this.recommendation = recommendation;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
