package com.project.interview.repository;

import com.project.interview.entity.InterviewAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InterviewAnalysisRepository
        extends JpaRepository<InterviewAnalysis, Long> {
}