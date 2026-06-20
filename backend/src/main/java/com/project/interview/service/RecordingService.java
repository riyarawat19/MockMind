package com.project.interview.service;

import com.project.interview.entity.InterviewSession;
import com.project.interview.entity.Recording;
import com.project.interview.repository.InterviewSessionRepository;
import com.project.interview.repository.RecordingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.*;

@Service
@RequiredArgsConstructor
public class RecordingService {

    private final RecordingRepository recordingRepository;
    private final InterviewSessionRepository sessionRepository;

    public Recording upload(
            Long sessionId,
            MultipartFile file
    ) throws Exception {

        InterviewSession session =
                sessionRepository.findById(sessionId)
                        .orElseThrow();

        String uploadDir = "uploads/";

        Files.createDirectories(
                Paths.get(uploadDir)
        );

        String filePath =
                uploadDir + file.getOriginalFilename();

        Files.copy(
                file.getInputStream(),
                Paths.get(filePath),
                StandardCopyOption.REPLACE_EXISTING
        );

        Recording recording =
                Recording.builder()
                        .fileName(file.getOriginalFilename())
                        .filePath(filePath)
                        .fileSize(file.getSize())
                        .session(session)
                        .build();

        return recordingRepository.save(recording);
    }
}