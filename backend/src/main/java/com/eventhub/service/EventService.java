
package com.eventhub.service;

import java.time.LocalDateTime;
import java.text.Normalizer;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventhub.dto.EventRequest;
import com.eventhub.dto.EventResponse;
import com.eventhub.entity.Event;
import com.eventhub.entity.Organization;
import com.eventhub.exception.ResourceNotFoundException;
import com.eventhub.repository.EventRepository;
import com.eventhub.repository.OrganizationRepository;
import com.eventhub.security.OrganizationSecurityUtil;

@Service
public class EventService {

    private final EventRepository eventRepository;
    private final OrganizationRepository organizationRepository;

    public EventService(
            EventRepository eventRepository,
            OrganizationRepository organizationRepository) {

        this.eventRepository = eventRepository;
        this.organizationRepository = organizationRepository;
    }

    @Transactional
    public EventResponse createEvent(EventRequest request) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Organization organization = organizationRepository
                .findById(organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Organization not found"
                    )
                );

        validateEventDates(
                request.getStartDateTime(),
                request.getEndDateTime()
        );

        Event event = new Event();

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setVenue(request.getVenue());
        event.setStartDateTime(request.getStartDateTime());
        event.setEndDateTime(request.getEndDateTime());
        event.setStatus("DRAFT");
        event.setCreatedAt(LocalDateTime.now());
        event.setOrganization(organization);

        Event savedEvent = eventRepository.save(event);

        return convertToResponse(savedEvent);
    }

    @Transactional(readOnly = true)
    public List<EventResponse> getAllEvents() {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        return eventRepository
                .findAllByOrganization_Id(organizationId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public EventResponse getEventById(Long eventId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Event event = eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Event not found"
                    )
                );

        return convertToResponse(event);
    }

    private void validateEventDates(
            LocalDateTime startDateTime,
            LocalDateTime endDateTime) {

        if (!endDateTime.isAfter(startDateTime)) {
            throw new IllegalArgumentException(
                    "Event end date and time must be after start date and time"
            );
        }
    }

    private EventResponse convertToResponse(Event event) {

        return new EventResponse(
                event.getId(),
                event.getTitle(),
                event.getDescription(),
                event.getVenue(),
                event.getStartDateTime(),
                event.getEndDateTime(),
                event.getStatus(),
                event.getSlug(),
                event.getCreatedAt()
        );
    }

    @Transactional
    public EventResponse updateEvent(
            Long eventId,
            EventRequest request) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Event event = eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        validateEventDates(
                request.getStartDateTime(),
                request.getEndDateTime()
        );

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setVenue(request.getVenue());
        event.setStartDateTime(request.getStartDateTime());
        event.setEndDateTime(request.getEndDateTime());

        Event updatedEvent = eventRepository.save(event);

        return convertToResponse(updatedEvent);
    }

    @Transactional
    public void deleteEvent(Long eventId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Event event = eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        eventRepository.delete(event);
    }

@Transactional
public EventResponse publishEvent(Long eventId) {

    Long organizationId =
            OrganizationSecurityUtil.getCurrentOrganizationId();

    Event event = eventRepository
            .findByIdAndOrganization_Id(eventId, organizationId)
            .orElseThrow(() ->
                new ResourceNotFoundException("Event not found")
            );

    if ("PUBLISHED".equals(event.getStatus())) {
        throw new IllegalArgumentException(
                "Event is already published"
        );
    }

    String baseSlug = generateSlug(event.getTitle());

    String uniqueSlug = baseSlug;
    int counter = 1;

    while (eventRepository.existsBySlug(uniqueSlug)) {
        uniqueSlug = baseSlug + "-" + counter;
        counter++;
    }

    event.setSlug(uniqueSlug);
    event.setStatus("PUBLISHED");

    Event publishedEvent = eventRepository.save(event);

    return convertToResponse(publishedEvent);
}

private String generateSlug(String title) {

    String slug = Normalizer
            .normalize(title, Normalizer.Form.NFD)
            .replaceAll("\\p{M}", "")
            .toLowerCase()
            .replaceAll("[^a-z0-9]+", "-")
            .replaceAll("^-|-$", "");

    if (slug.isBlank()) {
        slug = "event";
    }

    return slug;
}

@Transactional(readOnly = true)
public EventResponse getPublishedEventBySlug(String slug) {

    Event event = eventRepository
            .findBySlugAndStatus(slug, "PUBLISHED")
            .orElseThrow(() ->
                new ResourceNotFoundException(
                    "Published event not found"
                )
            );

    return convertToResponse(event);
}

//Get all published events across every organization
@Transactional(readOnly = true)
public List<EventResponse> getAllPublishedEvents() {

 return eventRepository
         .findAllByStatusOrderByStartDateTimeAsc("PUBLISHED")
         .stream()
         .map(this::convertToResponse)
         .toList();
}


}
