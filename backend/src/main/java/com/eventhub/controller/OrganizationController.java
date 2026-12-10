
package com.eventhub.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

import com.eventhub.dto.OrganizationRequest;
import com.eventhub.dto.OrganizationResponse;
import com.eventhub.service.OrganizationService;
import com.eventhub.dto.OrganizationLoginRequest;
import com.eventhub.dto.OrganizationLoginResponse;
@RestController
@RequestMapping("/api/organizations")
@CrossOrigin(origins = "http://localhost:5173")
public class OrganizationController {

    private final OrganizationService organizationService;

    public OrganizationController(OrganizationService organizationService) {
        this.organizationService = organizationService;
    }

    // Organization Registration API
    @PostMapping("/register")
    public ResponseEntity<OrganizationResponse> registerOrganization(
            @Valid @RequestBody OrganizationRequest request) {

        OrganizationResponse response =
                organizationService.registerOrganization(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Test API
    @GetMapping("/test")
    public String test() {
        return "Organization Controller is Working!";
    }

@PostMapping("/login")
public ResponseEntity<OrganizationLoginResponse> loginOrganization(
        @Valid @RequestBody OrganizationLoginRequest request) {

    OrganizationLoginResponse response =
            organizationService.loginOrganization(request);

    return ResponseEntity.ok(response);
}

}
