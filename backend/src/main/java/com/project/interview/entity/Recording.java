package com.project.interview.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "recordings")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Recording {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileName;

    private String filePath;

    private Long fileSize;

    @ManyToOne
    @JoinColumn(name = "session_id")
    private InterviewSession session;
}