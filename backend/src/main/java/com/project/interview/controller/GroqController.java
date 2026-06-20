package com.project.interview.controller;

import com.project.interview.service.GroqService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/groq")
@RequiredArgsConstructor
public class GroqController {

    private final GroqService groqService;

    @GetMapping
    public String test() {

        return groqService.analyzeTranscript(
                """
                My name is Akshat.
                I am a Java Backend Developer.
                I know Spring Boot, PostgreSQL, JWT and React.
                """
        );
    }
}