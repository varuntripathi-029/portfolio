// src/main/java/com/example/github/config/GithubConfig.java
package com.example.github.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.web.reactive.function.client.WebClient;

@Configuration
public class GithubConfig {

    private static final String GITHUB_API_BASE_URL = "https://api.github.com";

    @Bean
    public WebClient webClient() {
        return WebClient.builder()
                .baseUrl(GITHUB_API_BASE_URL)
                .defaultHeader(HttpHeaders.ACCEPT, "application/vnd.github.v3+json")
                .build();
    }
}