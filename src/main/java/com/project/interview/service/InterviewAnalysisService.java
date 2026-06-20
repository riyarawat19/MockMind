package com.project.interview.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.project.interview.dto.AnalysisResponse;
import com.project.interview.dto.GroqAnalysisResponse;
import com.project.interview.entity.InterviewAnalysis;
import com.project.interview.entity.Transcript;
import com.project.interview.repository.InterviewAnalysisRepository;
import com.project.interview.repository.TranscriptRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
public class InterviewAnalysisService {

    private final TranscriptRepository transcriptRepository;
    private final InterviewAnalysisRepository analysisRepository;
    private final GroqService groqService;
    private final ObjectMapper objectMapper;

    public AnalysisResponse analyzeTranscript(Long transcriptId) {

        Transcript transcript =
                transcriptRepository.findById(transcriptId)
                        .orElseThrow(
                                () -> new RuntimeException("Transcript not found")
                        );

        String prompt = """
Analyze this interview transcript.

Return ONLY raw JSON.

Do NOT use markdown.
Do NOT wrap response in ```json.
Do NOT add explanations.

{
  "overallScore": 0,
  "whatYouDidWell": "",
  "communicationImprovements": "",
  "technicalGaps": "",
  "nextSteps": ""
}

Transcript:
""" + transcript.getContent();

        try {

            String aiResponse =
                    groqService.analyzeTranscript(prompt);

            aiResponse = aiResponse
                    .replace("```json", "")
                    .replace("```", "")
                    .trim();

            System.out.println(aiResponse);

            GroqAnalysisResponse groqResult =
                    objectMapper.readValue(
                            aiResponse,
                            GroqAnalysisResponse.class
                    );

            InterviewAnalysis analysis =
                    InterviewAnalysis.builder()
                            .overallScore(groqResult.getOverallScore())
                            .whatYouDidWell(groqResult.getWhatYouDidWell())
                            .communicationImprovements(
                                    groqResult.getCommunicationImprovements()
                            )
                            .technicalGaps(
                                    groqResult.getTechnicalGaps()
                            )
                            .nextSteps(
                                    groqResult.getNextSteps()
                            )
                            .transcript(transcript)
                            .build();

            analysisRepository.save(analysis);

            return AnalysisResponse.builder()
                    .overallScore(groqResult.getOverallScore())
                    .whatYouDidWell(groqResult.getWhatYouDidWell())
                    .communicationImprovements(
                            groqResult.getCommunicationImprovements()
                    )
                    .technicalGaps(
                            groqResult.getTechnicalGaps()
                    )
                    .nextSteps(
                            groqResult.getNextSteps()
                    )
                    .build();

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException(
                    "Failed to analyze transcript",
                    e
            );
        }
    }
}