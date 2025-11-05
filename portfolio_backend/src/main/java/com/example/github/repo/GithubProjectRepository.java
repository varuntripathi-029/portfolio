// src/main/java/com/example/github/repo/GithubProjectRepository.java
package com.example.github.repo;

import com.example.github.model.GithubProject;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface GithubProjectRepository extends MongoRepository<GithubProject, String> {
}