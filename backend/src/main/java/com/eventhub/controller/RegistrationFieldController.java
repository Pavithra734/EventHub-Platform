
package com.eventhub.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.eventhub.dto.RegistrationFieldRequest;
import com.eventhub.dto.RegistrationFieldResponse;
import com.eventhub.service.RegistrationFieldService;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
@RequestMapping("/api/events/{eventId}/registration-fields")
@CrossOrigin(origins = "http://localhost:5173")
public class RegistrationFieldController {

    private final RegistrationFieldService fieldService;

    public RegistrationFieldController(
            RegistrationFieldService fieldService) {
        this.fieldService = fieldService;
    }

    @PostMapping
    public ResponseEntity<RegistrationFieldResponse> createField(
            @PathVariable Long eventId,
            @Valid @RequestBody RegistrationFieldRequest request) {

        RegistrationFieldResponse response =
                fieldService.createField(eventId, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<RegistrationFieldResponse>> getFields(
            @PathVariable Long eventId) {

        return ResponseEntity.ok(
                fieldService.getFields(eventId)
        );
    }

@PutMapping("/{fieldId}")
public ResponseEntity<RegistrationFieldResponse> updateField(
        @PathVariable Long eventId,
        @PathVariable Long fieldId,
        @Valid @RequestBody RegistrationFieldRequest request) {

    RegistrationFieldResponse response =
            fieldService.updateField(eventId, fieldId, request);

    return ResponseEntity.ok(response);
}

@DeleteMapping("/{fieldId}")
public ResponseEntity<Void> deleteField(
        @PathVariable Long eventId,
        @PathVariable Long fieldId) {

    fieldService.deleteField(eventId, fieldId);

    return ResponseEntity.noContent().build();
}

}
