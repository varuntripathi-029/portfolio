// src/main/java/com/example/github/controller/GithubController.java
package com.example.github.controller;

import com.example.github.model.GithubProject;
import com.example.github.service.GithubApiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:5173")
public class GithubController {

    private final GithubApiService githubApiService;

    @Autowired
    public GithubController(GithubApiService githubApiService) {
        this.githubApiService = githubApiService;
    }

    @GetMapping
    public List<GithubProject> getAllProjects() {
        return githubApiService.findAllProjects();
    }
}