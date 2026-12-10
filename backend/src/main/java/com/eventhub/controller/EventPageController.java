
package com.eventhub.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventhub.dto.EventPageRequest;
import com.eventhub.dto.EventPageResponse;
import com.eventhub.service.EventPageService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/events/{eventId}/page")
@CrossOrigin(origins = "http://localhost:5173")
public class EventPageController {

    private final EventPageService eventPageService;

    public EventPageController(EventPageService eventPageService) {
        this.eventPageService = eventPageService;
    }

    @PutMapping
    public ResponseEntity<EventPageResponse> saveEventPage(
            @PathVariable Long eventId,
            @Valid @RequestBody EventPageRequest request) {

        EventPageResponse response =
                eventPageService.saveEventPage(eventId, request);

        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<EventPageResponse> getEventPage(
            @PathVariable Long eventId) {

        EventPageResponse response =
                eventPageService.getEventPage(eventId);

        return ResponseEntity.ok(response);
    }
}
