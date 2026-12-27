package com.eventease.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.eventease.entity.EventCategory;
import com.eventease.service.EventCategoryService;

@RestController
@RequestMapping("/api/event-categories")
public class EventCategoryController {

    private final EventCategoryService categoryService;

    public EventCategoryController(EventCategoryService categoryService) {
        this.categoryService = categoryService;
    }

    // Create Event Category
    @PostMapping
    public ResponseEntity<EventCategory> createCategory(
            @RequestBody EventCategory category) {

        EventCategory createdCategory =
                categoryService.createCategory(category);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdCategory);
    }

    // Get All Categories
    @GetMapping
    public ResponseEntity<List<EventCategory>> getAllCategories() {

        return ResponseEntity.ok(
                categoryService.getAllCategories());
    }

    // Get Category By ID
    @GetMapping("/{id}")
    public ResponseEntity<EventCategory> getCategoryById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                categoryService.getCategoryById(id));
    }

    // Update Category
    @PutMapping("/{id}")
    public ResponseEntity<EventCategory> updateCategory(
            @PathVariable Long id,
            @RequestBody EventCategory category) {

        return ResponseEntity.ok(
                categoryService.updateCategory(id, category));
    }

    // Delete Category
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(
            @PathVariable Long id) {

        categoryService.deleteCategory(id);

        return ResponseEntity.noContent().build();
    }
}