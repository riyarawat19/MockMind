package com.project.interview.controller;

import com.project.interview.entity.Recording;
import com.project.interview.service.RecordingService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/recordings")
@RequiredArgsConstructor
public class RecordingController {

    private final RecordingService service;

    @PostMapping("/upload/{sessionId}")
    public Recording uploadRecording(
            @PathVariable Long sessionId,
            @RequestParam("file") MultipartFile file
    ) throws Exception {

        return service.upload(
                sessionId,
                file
        );
    }
}