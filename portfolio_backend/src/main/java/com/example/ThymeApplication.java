package com.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class ThymeApplication {

	public static void main(String[] args) {
		SpringApplication.run(ThymeApplication.class, args);
	}

}
