
package com.eventhub.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventhub.dto.EventPageRequest;
import com.eventhub.dto.EventPageResponse;
import com.eventhub.entity.Event;
import com.eventhub.entity.EventPage;
import com.eventhub.exception.ResourceNotFoundException;
import com.eventhub.repository.EventPageRepository;
import com.eventhub.repository.EventRepository;
import com.eventhub.security.OrganizationSecurityUtil;

@Service
public class EventPageService {

    private final EventPageRepository eventPageRepository;
    private final EventRepository eventRepository;

    public EventPageService(
            EventPageRepository eventPageRepository,
            EventRepository eventRepository) {

        this.eventPageRepository = eventPageRepository;
        this.eventRepository = eventRepository;
    }

    @Transactional
    public EventPageResponse saveEventPage(
            Long eventId,
            EventPageRequest request) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Event event = eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        EventPage eventPage = eventPageRepository
                .findByEvent_IdAndEvent_Organization_Id(
                        eventId, organizationId)
                .orElseGet(() -> {
                    EventPage newPage = new EventPage();
                    newPage.setEvent(event);
                    return newPage;
                });

        eventPage.setHeadline(request.getHeadline());
        eventPage.setSubheadline(request.getSubheadline());
        eventPage.setAbout(request.getAbout());
        eventPage.setBannerImageUrl(request.getBannerImageUrl());

        if (request.getTheme() != null &&
                !request.getTheme().isBlank()) {
            eventPage.setTheme(request.getTheme());
        }

        if (request.getPrimaryColor() != null &&
                !request.getPrimaryColor().isBlank()) {
            eventPage.setPrimaryColor(request.getPrimaryColor());
        }

        EventPage savedPage =
                eventPageRepository.save(eventPage);

        return convertToResponse(savedPage);
    }

    @Transactional(readOnly = true)
    public EventPageResponse getEventPage(Long eventId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        EventPage eventPage = eventPageRepository
                .findByEvent_IdAndEvent_Organization_Id(
                        eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Event landing page not found")
                );

        return convertToResponse(eventPage);
    }

    // NEW: Public landing page lookup using published event slug
    @Transactional(readOnly = true)
    public EventPageResponse getPublicEventPage(String slug) {

        Event event = eventRepository
                .findBySlugAndStatus(slug, "PUBLISHED")
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Published event not found")
                );

        EventPage eventPage = eventPageRepository
                .findByEvent_IdAndEvent_Organization_Id(
                        event.getId(),
                        event.getOrganization().getId())
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "Event landing page not found")
                );

        return convertToResponse(eventPage);
    }

    private EventPageResponse convertToResponse(EventPage page) {

        return new EventPageResponse(
                page.getId(),
                page.getEvent().getId(),
                page.getHeadline(),
                page.getSubheadline(),
                page.getAbout(),
                page.getBannerImageUrl(),
                page.getTheme(),
                page.getPrimaryColor()
        );
    }
}
