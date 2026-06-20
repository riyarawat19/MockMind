package com.project.interview.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "interview_analysis")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InterviewAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer overallScore;

    private Integer communicationScore;

    private Integer technicalScore;

    private Integer confidenceScore;

    @Column(columnDefinition = "TEXT")
    private String whatYouDidWell;

    @Column(columnDefinition = "TEXT")
    private String communicationImprovements;

    @Column(columnDefinition = "TEXT")
    private String technicalGaps;
    @Column(columnDefinition="TEXT")
    private String nextSteps;



    @OneToOne
    @JoinColumn(name = "transcript_id")
    private Transcript transcript;
}