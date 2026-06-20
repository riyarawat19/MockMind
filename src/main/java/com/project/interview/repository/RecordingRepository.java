package com.project.interview.repository;

import com.project.interview.entity.Recording;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RecordingRepository
        extends JpaRepository<Recording, Long> {
}