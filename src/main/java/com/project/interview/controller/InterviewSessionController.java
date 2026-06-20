package com.project.interview.controller;

import com.project.interview.dto.CreateSessionRequest;
import com.project.interview.entity.InterviewSession;
import com.project.interview.service.InterviewSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@RequiredArgsConstructor
public class InterviewSessionController {

    private final InterviewSessionService service;
    @GetMapping
    public List<InterviewSession> getAllSessions() {
        return service.getAllSessions();
    }
    @GetMapping("/{id}")
    public InterviewSession getSessionById(
            @PathVariable Long id
    ){
        return service.getSessionById(id);
    }

    @PostMapping
    public InterviewSession createSession(
            @RequestBody CreateSessionRequest request
    ){
        return service.createSession(request);
    }
}