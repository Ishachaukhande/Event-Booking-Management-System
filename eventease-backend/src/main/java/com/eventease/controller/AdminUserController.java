package com.eventease.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventease.entity.User;
import com.eventease.repository.UserRepository;

@RestController
@RequestMapping("/api/admin/users")
public class AdminUserController {

    private final UserRepository userRepository;

    public AdminUserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Get All Registered Users (Admin Only)
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {

        List<User> users = userRepository.findAll();

        List<Map<String, Object>> response = new ArrayList<>();

        for (User user : users) {

            Map<String, Object> userDetails = new HashMap<>();

            userDetails.put("id", user.getId());
            userDetails.put("name", user.getName());
            userDetails.put("email", user.getEmail());
            userDetails.put("role", user.getRole());

            response.add(userDetails);
        }

        return ResponseEntity.ok(response);
    }
}