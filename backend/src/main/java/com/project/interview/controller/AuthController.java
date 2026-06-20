package com.project.interview.controller;

import com.project.interview.dto.RegisterRequest;
import com.project.interview.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.project.interview.dto.LoginRequest;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public String register(
            @RequestBody RegisterRequest request
    ){
        return authService.register(request);
    }
    @PostMapping("/login")
    public String login(
            @RequestBody LoginRequest request
    ){
        return authService.login(request);
    }
}