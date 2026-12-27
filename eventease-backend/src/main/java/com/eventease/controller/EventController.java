package com.eventease.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.eventease.entity.Event;
import com.eventease.service.EventService;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    // Create Event
    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestBody Event event) {

        Event createdEvent = eventService.createEvent(event);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdEvent);
    }

    // Get All Available Events
    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {

        return ResponseEntity.ok(eventService.getAllEvents());
    }
 // Get All Events for Admin
    @GetMapping("/admin/all")
    public ResponseEntity<List<Event>> getAllEventsForAdmin() {
        return ResponseEntity.ok(
                eventService.getAllEventsForAdmin()
        );
    }

    // Get Event By ID
    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(
            @PathVariable Long id) {

        return ResponseEntity.ok(eventService.getEventById(id));
    }

    // Search Events By Name Or Venue
    @GetMapping("/search")
    public ResponseEntity<List<Event>> searchEvents(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                eventService.searchEvents(keyword));
    }

    // Filter Events By Category
    @GetMapping("/filter/category/{categoryId}")
    public ResponseEntity<List<Event>> filterEventsByCategory(
            @PathVariable Long categoryId) {

        return ResponseEntity.ok(
                eventService.filterEventsByCategory(categoryId));
    }

    // Filter Events By Date
    @GetMapping("/filter/date")
    public ResponseEntity<List<Event>> filterEventsByDate(

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime startDate,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            LocalDateTime endDate) {

        return ResponseEntity.ok(
                eventService.filterEventsByDate(startDate, endDate));
    }

    // Update Event
    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(
            @PathVariable Long id,
            @RequestBody Event event) {

        return ResponseEntity.ok(
                eventService.updateEvent(id, event));
    }

    // Delete / Deactivate Event
    @DeleteMapping("/{id}")
    public ResponseEntity<Event> deactivateEvent(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                eventService.deactivateEvent(id));
    }
}