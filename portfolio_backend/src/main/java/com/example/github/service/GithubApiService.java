// src/main/java/com/example/github/service/GithubApiService.java
package com.example.github.service;

import com.example.github.model.GithubProject;
import com.example.github.repo.GithubProjectRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;
import java.util.Arrays;
import java.util.List;

@Service
public class GithubApiService {

    private static final Logger logger = LoggerFactory.getLogger(GithubApiService.class);
    private final WebClient webClient;
    private final GithubProjectRepository githubProjectRepository;

    @Value("${github.api.token}")
    private String githubApiToken;

    public GithubApiService(WebClient webClient, GithubProjectRepository githubProjectRepository) {
        this.webClient = webClient;
        this.githubProjectRepository = githubProjectRepository;
    }

    // Fetches and saves projects from GitHub every 24 hours
    @Scheduled(fixedRate = 86400000) // 86,400,000 milliseconds = 24 hours
    public void fetchAndSaveProjects() {
        logger.info("Starting scheduled GitHub projects fetch...");

        webClient.get()
                .uri("/user/repos?type=owner&sort=updated")
                .header(HttpHeaders.AUTHORIZATION, "token " + githubApiToken)
                .retrieve()
                .bodyToMono(GithubProject[].class)
                .doOnSuccess(projectsArray -> {
                    List<GithubProject> projects = Arrays.asList(projectsArray);
                    if (projects != null && !projects.isEmpty()) {
                        githubProjectRepository.deleteAll(); // Optional: clears old data
                        githubProjectRepository.saveAll(projects);
                        logger.info("Successfully fetched and saved {} GitHub projects.", projects.size());
                    }
                })
                .doOnError(error -> logger.error("Failed to fetch GitHub projects: {}", error.getMessage()))
                .subscribe();
    }

    public List<GithubProject> findAllProjects() {
        return githubProjectRepository.findAll();
    }
}