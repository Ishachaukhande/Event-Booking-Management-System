
package com.eventease.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventease.dto.LoginRequest;
import com.eventease.dto.RegisterRequest;
import com.eventease.entity.User;
import com.eventease.service.AuthService;
import com.eventease.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final AuthService authService;

    public AuthController(UserService userService,
                          AuthService authService) {

        this.userService = userService;
        this.authService = authService;
    }

    // User Registration API
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(
            @RequestBody RegisterRequest request) {

        try {

            User user = new User();

            user.setName(request.getName());
            user.setEmail(request.getEmail());
            user.setPassword(request.getPassword());

            User registeredUser = userService.registerUser(user);

            Map<String, Object> response = new HashMap<>();

            response.put("message", "Registration successful.");
            response.put("userId", registeredUser.getId());
            response.put("name", registeredUser.getName());
            response.put("email", registeredUser.getEmail());
            response.put("role", registeredUser.getRole());

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(response);

        } catch (IllegalArgumentException e) {

            Map<String, Object> error = new HashMap<>();

            error.put("message", e.getMessage());

            return ResponseEntity.badRequest().body(error);
        }
    }

    // User Login API
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(
            @RequestBody LoginRequest request) {

        try {

            String token = authService.login(
                    request.getEmail(),
                    request.getPassword()
            );

            String role = authService.getUserRole(
                    request.getEmail()
            );

            Map<String, String> response = new HashMap<>();

            response.put("token", token);
            response.put("tokenType", "Bearer");
            response.put("role", role);

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {

            Map<String, String> error = new HashMap<>();

            error.put("message", e.getMessage());

            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(error);
        }
    }
}
