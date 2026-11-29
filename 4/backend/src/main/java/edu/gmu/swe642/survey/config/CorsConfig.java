/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Lets the Angular app on localhost:4200 call the REST API. Browsers block calls between
 * different ports unless the server allows them.
 */

package edu.gmu.swe642.survey.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:4200")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
    }
}
