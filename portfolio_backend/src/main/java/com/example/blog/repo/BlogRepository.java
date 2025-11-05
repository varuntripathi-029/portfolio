// src/main/java/com/example/blog/repo/BlogRepository.java
package com.example.blog.repo;

import com.example.blog.model.BlogPost;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface BlogRepository extends MongoRepository<BlogPost, String> {

    // Custom method to find all blog posts that have any of the specified tags
    List<BlogPost> findByTagsIn(List<String> tags);

    // Custom method to find a blog post by its slug for clean URLs
    BlogPost findBySlug(String slug);
}