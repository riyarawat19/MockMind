package com.project.interview.controller;

import com.project.interview.entity.Transcript;
import com.project.interview.service.TranscriptService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/transcripts")
@RequiredArgsConstructor
public class TranscriptController {

    private final TranscriptService service;

    @PostMapping("/{recordingId}")
    public Transcript createTranscript(
            @PathVariable Long recordingId
    ){
        return service.createTranscript(recordingId);
    }
}