package com.eventease.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.eventease.entity.Event;

public interface EventRepository extends JpaRepository<Event, Long> {

    List<Event> findByTitleContainingIgnoreCase(String title);

    List<Event> findByLocationContainingIgnoreCase(String location);

    List<Event> findByTitleContainingIgnoreCaseOrLocationContainingIgnoreCase(
            String title, String location);

    List<Event> findByStatus(String status);

    List<Event> findByCategory_Id(Long categoryId);

    List<Event> findByEventDateBetween(
            LocalDateTime startDate, LocalDateTime endDate);
    
    boolean existsByCategory_Id(Long categoryId);
    
    long countByEventDateAfterAndStatus(
            LocalDateTime eventDate, String status);
}