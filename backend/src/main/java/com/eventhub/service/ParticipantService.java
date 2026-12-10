
package com.eventhub.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.format.DateTimeFormatter;
import com.eventhub.dto.ParticipantRegistrationRequest;
import com.eventhub.dto.ParticipantResponse;
import com.eventhub.dto.ParticipantListResponse;
import com.eventhub.entity.Event;
import com.eventhub.entity.Participant;
import com.eventhub.entity.TicketCategory;
import com.eventhub.exception.ResourceNotFoundException;
import com.eventhub.repository.EventRepository;
import com.eventhub.repository.ParticipantRepository;
import com.eventhub.repository.TicketCategoryRepository;
import com.eventhub.security.OrganizationSecurityUtil;

@Service
public class ParticipantService {

    private static final Logger logger =
            LoggerFactory.getLogger(ParticipantService.class);

    private final EventRepository eventRepository;
    private final ParticipantRepository participantRepository;
    private final TicketCategoryRepository ticketCategoryRepository;
    private final EmailService emailService;

    // Single constructor for all dependencies
    public ParticipantService(
            EventRepository eventRepository,
            ParticipantRepository participantRepository,
            TicketCategoryRepository ticketCategoryRepository,
            EmailService emailService) {

        this.eventRepository = eventRepository;
        this.participantRepository = participantRepository;
        this.ticketCategoryRepository = ticketCategoryRepository;
        this.emailService = emailService;
    }

    // Participant registration
    @Transactional
    public ParticipantResponse registerParticipant(
            String slug,
            ParticipantRegistrationRequest request) {

        // Find only published events
        Event event = eventRepository
                .findBySlugAndStatus(slug, "PUBLISHED")
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Published event not found"
                    )
                );

        // Prevent duplicate registration
        if (participantRepository.existsByEvent_IdAndEmail(
                event.getId(), request.getEmail())) {

            throw new IllegalArgumentException(
                    "You have already registered for this event."
            );
        }

        // Find selected ticket category
        TicketCategory category = ticketCategoryRepository
                .findByIdAndEventIdForUpdate(
                        request.getTicketCategoryId(),
                        event.getId()
                )
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Ticket category not found for this event"
                    )
                );

        // Check ticket availability
        if (category.getBookedSeats() >= category.getTotalCapacity()) {
            throw new IllegalArgumentException(
                    "Sorry, this ticket category is sold out."
            );
        }

        // Create participant
        Participant participant = new Participant();

        participant.setEvent(event);
        participant.setTicketCategory(category);
        participant.setFullName(request.getFullName());
        participant.setEmail(request.getEmail());
        participant.setPhoneNumber(request.getPhoneNumber());
        participant.setCustomResponses(request.getCustomResponses());
        participant.setRegistrationStatus("CONFIRMED");
        participant.setRegisteredAt(LocalDateTime.now());

        // Update booked seats
        category.setBookedSeats(category.getBookedSeats() + 1);
        ticketCategoryRepository.save(category);

        // Save participant
        Participant savedParticipant =
                participantRepository.save(participant);

        // Send confirmation email
        // Email failure should not cancel a successful registration.
        try {
            emailService.sendRegistrationConfirmation(
                    savedParticipant.getEmail(),
                    savedParticipant.getFullName(),
                    savedParticipant.getEvent().getTitle(),
                    savedParticipant.getTicketCategory().getCategoryName()
            );

        } catch (Exception exception) {
            logger.error(
                    "Registration email could not be sent to {}",
                    savedParticipant.getEmail(),
                    exception
            );
        }

        return convertToResponse(savedParticipant);
    }

    // Convert participant entity into response DTO
    private ParticipantResponse convertToResponse(
            Participant participant) {

        return new ParticipantResponse(
                participant.getId(),
                participant.getEvent().getId(),
                participant.getEvent().getTitle(),
                participant.getTicketCategory().getId(),
                participant.getTicketCategory().getCategoryName(),
                participant.getFullName(),
                participant.getEmail(),
                participant.getPhoneNumber(),
                participant.getRegistrationStatus(),
                participant.getRegisteredAt()
        );
    }

    // Get all participants for an organization's event
    @Transactional(readOnly = true)
    public List<ParticipantListResponse> getParticipants(Long eventId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Event event = eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        List<Participant> participants =
                participantRepository
                    .findAllByEvent_IdAndEvent_Organization_Id(
                        event.getId(),
                        organizationId
                    );

        return participants.stream()
                .map(participant -> new ParticipantListResponse(
                        participant.getId(),
                        participant.getFullName(),
                        participant.getEmail(),
                        participant.getPhoneNumber(),
                        participant.getTicketCategory().getCategoryName(),
                        participant.getRegistrationStatus(),
                        participant.getRegisteredAt()
                ))
                .toList();
    }

    // Search participants by name or email
    @Transactional(readOnly = true)
    public List<ParticipantListResponse> searchParticipants(
            Long eventId,
            String keyword) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        if (keyword == null || keyword.isBlank()) {
            throw new IllegalArgumentException(
                    "Search keyword is required"
            );
        }

        List<Participant> participants =
                participantRepository.searchParticipants(
                        eventId,
                        organizationId,
                        keyword.trim()
                );

        return participants.stream()
                .map(participant -> new ParticipantListResponse(
                        participant.getId(),
                        participant.getFullName(),
                        participant.getEmail(),
                        participant.getPhoneNumber(),
                        participant.getTicketCategory().getCategoryName(),
                        participant.getRegistrationStatus(),
                        participant.getRegisteredAt()
                ))
                .toList();
    }

    // Legacy method retained from your existing code
    @Transactional(readOnly = true)
    public List<ParticipantListResponse> getParticipantsBySlug(String slug) {

        Event event = eventRepository
                .findBySlugAndStatus(slug, "PUBLISHED")
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Published event not found"
                    )
                );

        return getParticipants(event.getId());
    }

    // Filter participants by ticket category
    @Transactional(readOnly = true)
    public List<ParticipantListResponse> filterParticipantsByCategory(
            Long eventId,
            Long ticketCategoryId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        ticketCategoryRepository
                .findByIdAndEvent_IdAndEvent_Organization_Id(
                        ticketCategoryId,
                        eventId,
                        organizationId
                )
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Ticket category not found"
                    )
                );

        List<Participant> participants =
                participantRepository
                    .findAllByEvent_IdAndEvent_Organization_IdAndTicketCategory_Id(
                            eventId,
                            organizationId,
                            ticketCategoryId
                    );

        return participants.stream()
                .map(participant -> new ParticipantListResponse(
                        participant.getId(),
                        participant.getFullName(),
                        participant.getEmail(),
                        participant.getPhoneNumber(),
                        participant.getTicketCategory().getCategoryName(),
                        participant.getRegistrationStatus(),
                        participant.getRegisteredAt()
                ))
                .toList();
    }

    // Export participants as CSV

@Transactional(readOnly = true)
public String exportParticipantsToCsv(Long eventId) {

    Long organizationId =
            OrganizationSecurityUtil.getCurrentOrganizationId();

    eventRepository
            .findByIdAndOrganization_Id(eventId, organizationId)
            .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
            );

    List<Participant> participants =
            participantRepository
                    .findAllByEvent_IdAndEvent_Organization_Id(
                            eventId,
                            organizationId
                    );

    String header =
            "ID,Full Name,Email,Phone Number,Ticket Category,Status,Registered At";

    DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss");

    String rows = participants.stream()
            .map(p -> String.join(",",
                    csvValue(String.valueOf(p.getId())),
                    csvValue(p.getFullName()),
                    csvValue(p.getEmail()),

                    // Keep phone number as text in Excel
                    csvValue("=\"" + p.getPhoneNumber() + "\""),

                    csvValue(p.getTicketCategory().getCategoryName()),
                    csvValue(p.getRegistrationStatus()),

                    csvValue(
                            p.getRegisteredAt() == null
                                    ? ""
                                    : p.getRegisteredAt().format(formatter)
                    )
            ))
            .collect(Collectors.joining("\n"));

    // UTF-8 BOM helps Excel recognize UTF-8 CSV files
    return "\uFEFF" + header + "\n" + rows;
}

// Escape CSV values
private String csvValue(String value) {

    if (value == null) {
        return "\"\"";
    }

    return "\"" + value.replace("\"", "\"\"") + "\"";
}


@Transactional
public void cancelParticipant(Long eventId, Long participantId) {

    Long organizationId =
            OrganizationSecurityUtil.getCurrentOrganizationId();

    // Verify event belongs to the logged-in organization
    eventRepository
            .findByIdAndOrganization_Id(eventId, organizationId)
            .orElseThrow(() ->
                new ResourceNotFoundException("Event not found")
            );

    // Find participant belonging to this organization and event
    Participant participant = participantRepository
            .findByIdAndEvent_IdAndEvent_Organization_Id(
                    participantId,
                    eventId,
                    organizationId
            )
            .orElseThrow(() ->
                new ResourceNotFoundException("Participant not found")
            );

    // Prevent cancelling an already cancelled registration
    if ("CANCELLED".equals(participant.getRegistrationStatus())) {
        throw new IllegalArgumentException(
                "Participant registration is already cancelled"
        );
    }

    // Update participant status
    participant.setRegistrationStatus("CANCELLED");
    participantRepository.save(participant);

    // Release the booked ticket
    TicketCategory category = ticketCategoryRepository
            .findByIdAndEventIdForUpdate(
                    participant.getTicketCategory().getId(),
                    eventId
            )
            .orElseThrow(() ->
                new ResourceNotFoundException("Ticket category not found")
            );

    category.setBookedSeats(
            Math.max(0, category.getBookedSeats() - 1)
    );

    ticketCategoryRepository.save(category);
}

}
