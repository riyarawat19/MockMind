package com.project.interview.service;

import com.project.interview.dto.CreateSessionRequest;
import com.project.interview.entity.InterviewSession;
import com.project.interview.entity.enums.SessionStatus;
import com.project.interview.repository.InterviewSessionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class InterviewSessionService {
    public List<InterviewSession> getAllSessions() {
        return repository.findAll();
    }
    public InterviewSession getSessionById(Long id) {

        return repository.findById(id)
                .orElseThrow(
                        () -> new RuntimeException(
                                "Session not found"
                        )
                );
    }

    private final InterviewSessionRepository repository;

    public InterviewSession createSession(
            CreateSessionRequest request
    ){

        InterviewSession session =
                InterviewSession.builder()
                        .title(request.getTitle())
                        .supabaseUserId(
                                request.getSupabaseUserId()
                        )
                        .status(SessionStatus.CREATED)
                        .createdAt(LocalDateTime.now())
                        .build();

        return repository.save(session);
    }
}