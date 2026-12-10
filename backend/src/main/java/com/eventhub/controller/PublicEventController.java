
package com.eventhub.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventhub.dto.EventResponse;
import com.eventhub.dto.EventPageResponse;
import com.eventhub.dto.TicketCategoryResponse;
import com.eventhub.dto.RegistrationFieldResponse;

import com.eventhub.service.EventService;
import com.eventhub.service.EventPageService;
import com.eventhub.service.TicketCategoryService;
import com.eventhub.service.RegistrationFieldService;

@RestController
@RequestMapping("/api/public/events")
@CrossOrigin(origins = "http://localhost:5173")
public class PublicEventController {

    private final EventService eventService;
    private final EventPageService eventPageService;
    private final TicketCategoryService ticketCategoryService;
    private final RegistrationFieldService registrationFieldService;

    public PublicEventController(
            EventService eventService,
            EventPageService eventPageService,
            TicketCategoryService ticketCategoryService,
            RegistrationFieldService registrationFieldService) {

        this.eventService = eventService;
        this.eventPageService = eventPageService;
        this.ticketCategoryService = ticketCategoryService;
        this.registrationFieldService = registrationFieldService;
    }

    // Get published event details
    @GetMapping("/{slug}")
    public ResponseEntity<EventResponse> getPublishedEvent(
            @PathVariable String slug) {

        EventResponse response =
                eventService.getPublishedEventBySlug(slug);

        return ResponseEntity.ok(response);
    }

    // NEW: Get public landing page details
    @GetMapping("/{slug}/page")
    public ResponseEntity<EventPageResponse> getPublicEventPage(
            @PathVariable String slug) {

        EventPageResponse response =
                eventPageService.getPublicEventPage(slug);

        return ResponseEntity.ok(response);
    }

    // Get ticket categories for a public published event
    @GetMapping("/{slug}/ticket-categories")
    public ResponseEntity<List<TicketCategoryResponse>> getPublicCategories(
            @PathVariable String slug) {

        List<TicketCategoryResponse> response =
                ticketCategoryService.getPublicCategories(slug);

        return ResponseEntity.ok(response);
    }

    // Get custom registration fields for a public published event
    @GetMapping("/{slug}/registration-fields")
    public ResponseEntity<List<RegistrationFieldResponse>> getPublicFields(
            @PathVariable String slug) {

        List<RegistrationFieldResponse> response =
                registrationFieldService.getPublicFields(slug);

        return ResponseEntity.ok(response);
    }
    
 // Get all published events across every organization
    @GetMapping
    public ResponseEntity<List<EventResponse>> getAllPublishedEvents() {

        List<EventResponse> response =
                eventService.getAllPublishedEvents();

        return ResponseEntity.ok(response);
    }
}
