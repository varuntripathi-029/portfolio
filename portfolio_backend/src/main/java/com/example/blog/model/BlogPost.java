// src/main/java/com/example/blog/model/BlogPost.java
package com.example.blog.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "blog_posts")
public class BlogPost {

    @Id
    private String id;
    private String title;
    private String content;
    private String slug;
    private List<String> tags;
    private String status;
    private LocalDateTime publicationDate;
    private LocalDateTime lastUpdatedDate;

    // Default constructor for MongoDB
    public BlogPost() {
        this.publicationDate = LocalDateTime.now();
        this.lastUpdatedDate = LocalDateTime.now();
        this.status = "DRAFT";
    }

    // Constructor for creating new posts
    public BlogPost(String title, String content, String slug, List<String> tags) {
        this.title = title;
        this.content = content;
        this.slug = slug;
        this.tags = tags;
        this.publicationDate = LocalDateTime.now();
        this.lastUpdatedDate = LocalDateTime.now();
        this.status = "DRAFT";
    }

    // Getters and Setters for all fields
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public List<String> getTags() {
        return tags;
    }

    public void setTags(List<String> tags) {
        this.tags = tags;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getPublicationDate() {
        return publicationDate;
    }

    public void setPublicationDate(LocalDateTime publicationDate) {
        this.publicationDate = publicationDate;
    }

    public LocalDateTime getLastUpdatedDate() {
        return lastUpdatedDate;
    }

    public void setLastUpdatedDate(LocalDateTime lastUpdatedDate) {
        this.lastUpdatedDate = lastUpdatedDate;
    }
}