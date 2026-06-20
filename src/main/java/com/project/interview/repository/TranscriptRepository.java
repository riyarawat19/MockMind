package com.project.interview.repository;

import com.project.interview.entity.Transcript;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TranscriptRepository
        extends JpaRepository<Transcript, Long> {
    Optional<Transcript> findByRecordingId(Long recordingId);

}