package com.example.contact.controller;

import com.example.contact.model.ContactMessage;
import com.example.contact.service.ContactService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    private final ContactService contactService;

    @Autowired
    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<String> submitContactMessage(@Valid @RequestBody ContactMessage contactMessage) {
        contactService.saveAndNotify(contactMessage);
        return new ResponseEntity<>("Message submitted successfully.", HttpStatus.OK);
    }
}