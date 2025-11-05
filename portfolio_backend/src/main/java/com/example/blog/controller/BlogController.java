// src/main/java/com/example/blog/controller/BlogController.java
package com.example.blog.controller;

import com.example.blog.model.BlogPost;
import com.example.blog.service.BlogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/blogs")
@CrossOrigin(origins = "http://localhost:5173")
public class BlogController {

    private final BlogService blogService;

    @Autowired
    public BlogController(BlogService blogService) {
        this.blogService = blogService;
    }

    // GET all blog posts
    @GetMapping
    public List<BlogPost> getAllBlogPosts() {
        return blogService.findAllBlogPosts();
    }

    // GET a blog post by ID
    @GetMapping("/{id}")
    public ResponseEntity<BlogPost> getBlogPostById(@PathVariable String id) {
        Optional<BlogPost> post = blogService.findBlogPostById(id);
        return post.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // GET blog post by slug for clean URLs
    @GetMapping("/slug/{slug}")
    public ResponseEntity<BlogPost> getBlogPostBySlug(@PathVariable String slug) {
        BlogPost post = blogService.findBlogPostBySlug(slug);
        if (post != null) {
            return new ResponseEntity<>(post, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    // GET blog posts by tags
    @GetMapping("/search")
    public List<BlogPost> getBlogPostsByTags(@RequestParam List<String> tags) {
        return blogService.findBlogPostsByTags(tags);
    }

    // POST a new blog post
    @PostMapping
    public ResponseEntity<BlogPost> createBlogPost(@RequestBody BlogPost blogPost) {
        BlogPost savedPost = blogService.createBlogPost(blogPost);
        return new ResponseEntity<>(savedPost, HttpStatus.CREATED);
    }

    // PUT/Update an existing blog post
    @PutMapping("/{id}")
    public ResponseEntity<BlogPost> updateBlogPost(@PathVariable String id, @RequestBody BlogPost blogPost) {
        Optional<BlogPost> updatedPost = blogService.updateBlogPost(id, blogPost);
        return updatedPost.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    // DELETE a blog post by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBlogPost(@PathVariable String id) {
        if (blogService.blogPostExists(id)) {
            blogService.deleteBlogPostById(id);
            return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }
}