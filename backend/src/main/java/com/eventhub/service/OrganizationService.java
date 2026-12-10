
package com.eventhub.service;

import java.time.LocalDateTime;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.eventhub.dto.OrganizationRequest;
import com.eventhub.dto.OrganizationResponse;
import com.eventhub.entity.Organization;
import com.eventhub.exception.EmailAlreadyExistsException;
import com.eventhub.repository.OrganizationRepository;
import com.eventhub.dto.OrganizationLoginRequest;
import com.eventhub.dto.OrganizationLoginResponse;
import com.eventhub.exception.InvalidCredentialsException;
import com.eventhub.service.JwtService;

@Service
public class OrganizationService {

    private final OrganizationRepository organizationRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public OrganizationService(
            OrganizationRepository organizationRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.organizationRepository = organizationRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public OrganizationResponse registerOrganization(
            OrganizationRequest request) {

        // Check duplicate email
    	if (organizationRepository.existsByEmail(request.getEmail())) {
    	    throw new EmailAlreadyExistsException("Email is already registered!");
    	}

        // Create organization object
        Organization organization = new Organization();

        organization.setOrganizationName(request.getOrganizationName());
        organization.setEmail(request.getEmail());

        // Hash password using BCrypt
        organization.setPassword(
                passwordEncoder.encode(request.getPassword()));

        organization.setContactNumber(request.getContactNumber());
        organization.setCreatedAt(LocalDateTime.now());

        // Save organization in database
        Organization savedOrganization =
                organizationRepository.save(organization);

        // Return safe response without password
        return new OrganizationResponse(
                savedOrganization.getId(),
                savedOrganization.getOrganizationName(),
                savedOrganization.getEmail(),
                savedOrganization.getContactNumber(),
                savedOrganization.getCreatedAt()
        );
    }

    public OrganizationLoginResponse loginOrganization(
            OrganizationLoginRequest request) {

        // Find organization using email
        Organization organization = organizationRepository
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                    new InvalidCredentialsException(
                        "Invalid email or password"));

        // Verify password
        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                organization.getPassword()
        );

        if (!passwordMatches) {
            throw new InvalidCredentialsException(
                    "Invalid email or password");
        }

        // Generate JWT token
        String token = jwtService.generateToken(
                organization.getId(),
                organization.getEmail()
        );

        // Return organization details with JWT token
        return new OrganizationLoginResponse(
                organization.getId(),
                organization.getOrganizationName(),
                organization.getEmail(),
                token
        );
    }

}
