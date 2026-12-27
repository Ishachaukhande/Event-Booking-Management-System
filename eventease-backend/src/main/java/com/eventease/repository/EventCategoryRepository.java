package com.eventease.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventease.entity.EventCategory;

public interface EventCategoryRepository extends JpaRepository<EventCategory, Long> {

    Optional<EventCategory> findByName(String name);

    boolean existsByName(String name);
}