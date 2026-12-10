
package com.eventhub.controller;

import java.util.List;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.eventhub.dto.ParticipantListResponse;
import com.eventhub.service.ParticipantService;

@RestController
@RequestMapping("/api/events/{eventId}/participants")
public class ParticipantManagementController {

    private final ParticipantService participantService;

    public ParticipantManagementController(
            ParticipantService participantService) {

        this.participantService = participantService;
    }

    @GetMapping
    public ResponseEntity<List<ParticipantListResponse>> getParticipants(
            @PathVariable Long eventId) {

        List<ParticipantListResponse> participants =
                participantService.getParticipants(eventId);

        return ResponseEntity.ok(participants);
    }
    @GetMapping("/search")
    public ResponseEntity<List<ParticipantListResponse>> searchParticipants(
            @PathVariable Long eventId,
            @RequestParam String keyword) {

        List<ParticipantListResponse> participants =
                participantService.searchParticipants(eventId, keyword);

        return ResponseEntity.ok(participants);
    }
    @GetMapping("/filter")
    public ResponseEntity<List<ParticipantListResponse>> filterParticipants(
            @PathVariable Long eventId,
            @RequestParam Long ticketCategoryId) {

        List<ParticipantListResponse> participants =
                participantService.filterParticipantsByCategory(
                        eventId,
                        ticketCategoryId
                );

        return ResponseEntity.ok(participants);
    }
    @GetMapping("/export")
    public ResponseEntity<String> exportParticipants(
            @PathVariable Long eventId) {

        String csv =
                participantService.exportParticipantsToCsv(eventId);

        return ResponseEntity.ok()
                .header(
                    HttpHeaders.CONTENT_DISPOSITION,
                    "attachment; filename=event-" + eventId + "-participants.csv"
                )
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv);
    }

@DeleteMapping("/{participantId}")
public ResponseEntity<Void> cancelParticipant(
        @PathVariable Long eventId,
        @PathVariable Long participantId) {

    participantService.cancelParticipant(eventId, participantId);

    return ResponseEntity.noContent().build();
}

}
