package com.project.interview.dto;

import lombok.Data;

@Data
public class CreateSessionRequest {

    private String title;

    private String supabaseUserId;
}