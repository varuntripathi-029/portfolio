// src/main/java/com/example/blog/service/BlogService.java
package com.example.blog.service;

import com.example.blog.model.BlogPost;
import com.example.blog.repo.BlogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BlogService {

    private final BlogRepository blogRepository;

    @Autowired
    public BlogService(BlogRepository blogRepository) {
        this.blogRepository = blogRepository;
    }

    // GET all blog posts
    public List<BlogPost> findAllBlogPosts() {
        return blogRepository.findAll();
    }

    // GET a single blog post by ID
    public Optional<BlogPost> findBlogPostById(String id) {
        return blogRepository.findById(id);
    }

    // GET a single blog post by slug
    public BlogPost findBlogPostBySlug(String slug) {
        return blogRepository.findBySlug(slug);
    }

    // GET blog posts by tags
    public List<BlogPost> findBlogPostsByTags(List<String> tags) {
        return blogRepository.findByTagsIn(tags);
    }

    // POST/Save a new blog post
    public BlogPost createBlogPost(BlogPost blogPost) {
        blogPost.setPublicationDate(LocalDateTime.now());
        blogPost.setLastUpdatedDate(LocalDateTime.now());
        return blogRepository.save(blogPost);
    }

    // PUT/Update an existing blog post
    public Optional<BlogPost> updateBlogPost(String id, BlogPost updatedPost) {
        Optional<BlogPost> existingPost = blogRepository.findById(id);

        if (existingPost.isPresent()) {
            BlogPost postToUpdate = existingPost.get();
            postToUpdate.setTitle(updatedPost.getTitle());
            postToUpdate.setContent(updatedPost.getContent());
            postToUpdate.setSlug(updatedPost.getSlug());
            postToUpdate.setTags(updatedPost.getTags());
            postToUpdate.setStatus(updatedPost.getStatus());
            postToUpdate.setLastUpdatedDate(LocalDateTime.now());

            return Optional.of(blogRepository.save(postToUpdate));
        } else {
            return Optional.empty();
        }
    }

    // DELETE a blog post by ID
    public void deleteBlogPostById(String id) {
        blogRepository.deleteById(id);
    }

    // Check if a blog post exists by ID
    public boolean blogPostExists(String id) {
        return blogRepository.existsById(id);
    }
}