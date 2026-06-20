package com.project.interview.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class GroqAnalysisResponse {

    private Integer overallScore;

    private String whatYouDidWell;

    private String communicationImprovements;

    private String technicalGaps;

    private String nextSteps;
}