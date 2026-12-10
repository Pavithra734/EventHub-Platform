
package com.eventhub.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventhub.dto.TicketCategoryRequest;
import com.eventhub.dto.TicketCategoryResponse;
import com.eventhub.entity.Event;
import com.eventhub.entity.TicketCategory;
import com.eventhub.exception.ResourceNotFoundException;
import com.eventhub.repository.EventRepository;
import com.eventhub.repository.TicketCategoryRepository;
import com.eventhub.security.OrganizationSecurityUtil;

@Service
public class TicketCategoryService {

    private final TicketCategoryRepository ticketCategoryRepository;
    private final EventRepository eventRepository;

    public TicketCategoryService(
            TicketCategoryRepository ticketCategoryRepository,
            EventRepository eventRepository) {

        this.ticketCategoryRepository = ticketCategoryRepository;
        this.eventRepository = eventRepository;
    }

    // Create ticket category
    public TicketCategoryResponse createCategory(
            Long eventId,
            TicketCategoryRequest request) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Event event = eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found"));

        if (request.getPrice() == null ||
                request.getPrice() != 0.0) {

            throw new IllegalArgumentException(
                    "All tickets must be free. Price must be 0."
            );
        }

        TicketCategory category = new TicketCategory();

        category.setEvent(event);
        category.setCategoryName(request.getCategoryName());
        category.setPrice(0.0);
        category.setTotalCapacity(request.getTotalCapacity());
        category.setBookedSeats(0);

        TicketCategory saved =
                ticketCategoryRepository.save(category);

        return convertToResponse(saved);
    }

    // Get all categories for an event (organization only)
    @Transactional(readOnly = true)
    public List<TicketCategoryResponse> getCategories(Long eventId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found"));

        return ticketCategoryRepository
                .findAllByEvent_Id(eventId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get ticket categories for a public published event
    @Transactional(readOnly = true)
    public List<TicketCategoryResponse> getPublicCategories(String slug) {

        Event event = eventRepository
                .findBySlugAndStatus(slug, "PUBLISHED")
                .orElseThrow(() ->
                    new ResourceNotFoundException("Published event not found"));

        return ticketCategoryRepository
                .findAllByEvent_Id(event.getId())
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Update ticket category
    public TicketCategoryResponse updateCategory(
            Long eventId,
            Long categoryId,
            TicketCategoryRequest request) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        TicketCategory category = ticketCategoryRepository
                .findByIdAndEvent_IdAndEvent_Organization_Id(
                        categoryId, eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Ticket category not found"));

        if (request.getPrice() == null ||
                request.getPrice() != 0.0) {

            throw new IllegalArgumentException(
                    "All tickets must be free. Price must be 0."
            );
        }

        if (request.getTotalCapacity() < category.getBookedSeats()) {

            throw new IllegalArgumentException(
                    "Capacity cannot be less than booked seats."
            );
        }

        category.setCategoryName(request.getCategoryName());
        category.setPrice(0.0);
        category.setTotalCapacity(request.getTotalCapacity());

        TicketCategory updated =
                ticketCategoryRepository.save(category);

        return convertToResponse(updated);
    }

    // Delete ticket category
    public void deleteCategory(
            Long eventId,
            Long categoryId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        TicketCategory category = ticketCategoryRepository
                .findByIdAndEvent_IdAndEvent_Organization_Id(
                        categoryId, eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Ticket category not found"));

        if (category.getBookedSeats() > 0) {

            throw new IllegalArgumentException(
                    "Cannot delete a category with existing bookings."
            );
        }

        ticketCategoryRepository.delete(category);
    }

    // Convert entity to response
    private TicketCategoryResponse convertToResponse(
            TicketCategory category) {

        int availableSeats =
                category.getTotalCapacity() -
                category.getBookedSeats();

        return new TicketCategoryResponse(
                category.getId(),
                category.getEvent().getId(),
                category.getCategoryName(),
                category.getPrice(),
                category.getTotalCapacity(),
                category.getBookedSeats(),
                availableSeats
        );
    }
}
