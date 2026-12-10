
package com.eventhub.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventhub.dto.ParticipantRegistrationRequest;
import com.eventhub.dto.ParticipantResponse;
import com.eventhub.service.ParticipantService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/public/events/{slug}/registrations")
@CrossOrigin(origins = "http://localhost:5173")
public class ParticipantController {

    private final ParticipantService participantService;

    public ParticipantController(
            ParticipantService participantService) {

        this.participantService = participantService;
    }

    @PostMapping
    public ResponseEntity<ParticipantResponse> registerParticipant(
            @PathVariable String slug,
            @Valid @RequestBody ParticipantRegistrationRequest request) {

        ParticipantResponse response =
                participantService.registerParticipant(slug, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}
