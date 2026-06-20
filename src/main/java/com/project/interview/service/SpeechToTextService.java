package com.project.interview.service;

import com.project.interview.dto.GroqTranscriptResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.io.File;

@Service
@RequiredArgsConstructor
public class SpeechToTextService {

    private final RestTemplate restTemplate;

    @Value("${groq.api.key}")
    private String apiKey;

    @Value("${groq.audio.url}")
    private String audioUrl;

    public String transcribe(File audioFile) {

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(apiKey);
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body =
                new LinkedMultiValueMap<>();

        body.add("file",
                new FileSystemResource(audioFile));

        body.add("model",
                "whisper-large-v3");

        HttpEntity<MultiValueMap<String, Object>> request =
                new HttpEntity<>(body, headers);

        ResponseEntity<GroqTranscriptResponse> response =
                restTemplate.exchange(
                        audioUrl,
                        HttpMethod.POST,
                        request,
                        GroqTranscriptResponse.class
                );

        return response.getBody().getText();


    }
}