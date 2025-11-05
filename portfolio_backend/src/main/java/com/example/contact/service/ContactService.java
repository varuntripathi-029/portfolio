package com.example.contact.service;

import com.example.contact.model.ContactMessage;
import com.example.contact.repo.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ContactService {

    private final ContactRepository contactRepository;
    private final JavaMailSender mailSender;

    @Autowired
    public ContactService(ContactRepository contactRepository, JavaMailSender mailSender) {
        this.contactRepository = contactRepository;
        this.mailSender = mailSender;
    }

    public ContactMessage saveAndNotify(ContactMessage contactMessage) {
        // 1. Save the message to the database
        ContactMessage savedMessage = contactRepository.save(contactMessage);

        // 2. Send email notification
        sendNotificationEmail(savedMessage);

        return savedMessage;
    }

    private void sendNotificationEmail(ContactMessage message) {
        SimpleMailMessage email = new SimpleMailMessage();
        email.setFrom("your_sender_email@gmail.com"); // Replace with the sender email configured in application.properties
        email.setTo("babemario0o0@gmail.com"); // Your personal email
        email.setSubject("New Contact Message from your Portfolio Website");
        email.setText("Name: " + message.getName() + "\n"
                + "Email: " + message.getEmail() + "\n\n"
                + "Message:\n" + message.getMessage());

        mailSender.send(email);
    }
}