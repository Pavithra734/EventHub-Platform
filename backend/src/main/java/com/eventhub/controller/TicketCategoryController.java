
package com.eventhub.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventhub.dto.TicketCategoryRequest;
import com.eventhub.dto.TicketCategoryResponse;
import com.eventhub.service.TicketCategoryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/events/{eventId}/ticket-categories")
@CrossOrigin(origins = "http://localhost:5173")
public class TicketCategoryController {

    private final TicketCategoryService ticketCategoryService;

    public TicketCategoryController(
            TicketCategoryService ticketCategoryService) {

        this.ticketCategoryService = ticketCategoryService;
    }

    // Create ticket category
    @PostMapping
    public ResponseEntity<TicketCategoryResponse> createCategory(
            @PathVariable Long eventId,
            @Valid @RequestBody TicketCategoryRequest request) {

        TicketCategoryResponse response =
                ticketCategoryService.createCategory(eventId, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get all ticket categories
    @GetMapping
    public ResponseEntity<List<TicketCategoryResponse>> getCategories(
            @PathVariable Long eventId) {

        return ResponseEntity.ok(
                ticketCategoryService.getCategories(eventId)
        );
    }

    // Update ticket category
    @PutMapping("/{categoryId}")
    public ResponseEntity<TicketCategoryResponse> updateCategory(
            @PathVariable Long eventId,
            @PathVariable Long categoryId,
            @Valid @RequestBody TicketCategoryRequest request) {

        TicketCategoryResponse response =
                ticketCategoryService.updateCategory(
                        eventId, categoryId, request);

        return ResponseEntity.ok(response);
    }

    // Delete ticket category
    @DeleteMapping("/{categoryId}")
    public ResponseEntity<Void> deleteCategory(
            @PathVariable Long eventId,
            @PathVariable Long categoryId) {

        ticketCategoryService.deleteCategory(eventId, categoryId);

        return ResponseEntity.noContent().build();
    }
}
