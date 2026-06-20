package com.project.interview.controller;

import com.project.interview.dto.AnalysisResponse;
import com.project.interview.service.InterviewAnalysisService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/analysis")
@RequiredArgsConstructor
public class InterviewAnalysisController {

    private final InterviewAnalysisService service;

    @PostMapping("/{transcriptId}")
    public AnalysisResponse analyze(
            @PathVariable Long transcriptId
    ){
        return service.analyzeTranscript(transcriptId);
    }
}