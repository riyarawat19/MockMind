package com.project.interview.service;

import com.project.interview.entity.Recording;
import com.project.interview.entity.Transcript;
import com.project.interview.repository.RecordingRepository;
import com.project.interview.repository.TranscriptRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.io.File;

@Service
@RequiredArgsConstructor
public class TranscriptService {

    private final TranscriptRepository transcriptRepository;
    private final RecordingRepository recordingRepository;
    private final SpeechToTextService speechToTextService;;

    public Transcript createTranscript(Long recordingId) {

        return transcriptRepository
                .findByRecordingId(recordingId)
                .orElseGet(() -> {

                    Recording recording =
                            recordingRepository.findById(recordingId)
                                    .orElseThrow(
                                            () -> new RuntimeException("Recording not found")
                                    );
                    System.out.println("Recording Path = " + recording.getFilePath());
                    File audioFile =
                            new File(
                                    recording.getFilePath()
                            );
                    System.out.println(audioFile.exists());

                    String transcriptText =
                            speechToTextService
                                    .transcribe(audioFile);

                    Transcript transcript =
                            Transcript.builder()
                                    .content(transcriptText)
                                    .recording(recording)
                                    .build();

                    return transcriptRepository.save(transcript);
                });
    }
}