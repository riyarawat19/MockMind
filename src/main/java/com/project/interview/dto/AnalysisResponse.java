package com.project.interview.dto;

import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AnalysisResponse {

    private Integer overallScore;

    private String whatYouDidWell;

    private String communicationImprovements;

    private String technicalGaps;

    private String nextSteps;
}