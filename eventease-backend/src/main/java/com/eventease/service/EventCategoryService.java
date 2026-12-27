package com.eventease.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.eventease.entity.EventCategory;
import com.eventease.repository.EventCategoryRepository;
import com.eventease.repository.EventRepository;

@Service
public class EventCategoryService {

    private final EventCategoryRepository categoryRepository;
    private final EventRepository eventRepository;

    public EventCategoryService(EventCategoryRepository categoryRepository,
                                EventRepository eventRepository) {
        this.categoryRepository = categoryRepository;
        this.eventRepository = eventRepository;
    }

    // Create Category
    public EventCategory createCategory(EventCategory category) {

        if (categoryRepository.existsByName(category.getName())) {
            throw new IllegalArgumentException(
                    "Category already exists.");
        }

        return categoryRepository.save(category);
    }

    // Get All Categories
    public List<EventCategory> getAllCategories() {
        return categoryRepository.findAll();
    }

    // Get Category By ID
    public EventCategory getCategoryById(Long id) {

        return categoryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Category not found."));
    }

    // Update Category
    public EventCategory updateCategory(Long id,
                                        EventCategory categoryDetails) {

        EventCategory existingCategory = getCategoryById(id);

        EventCategory duplicateCategory =
                categoryRepository.findByName(categoryDetails.getName())
                        .orElse(null);

        if (duplicateCategory != null
                && !duplicateCategory.getId().equals(id)) {
            throw new IllegalArgumentException(
                    "Category name already exists.");
        }

        existingCategory.setName(categoryDetails.getName());
        existingCategory.setDescription(
                categoryDetails.getDescription());

        return categoryRepository.save(existingCategory);
    }

    // Delete Category
    public void deleteCategory(Long id) {

        EventCategory category = getCategoryById(id);

        if (eventRepository.existsByCategory_Id(id)) {
            throw new IllegalStateException(
                    "Cannot delete a category assigned to an event.");
        }

        categoryRepository.delete(category);
    }
}