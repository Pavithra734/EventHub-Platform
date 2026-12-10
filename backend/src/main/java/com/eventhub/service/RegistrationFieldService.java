
package com.eventhub.service;

import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.eventhub.dto.RegistrationFieldRequest;
import com.eventhub.dto.RegistrationFieldResponse;
import com.eventhub.entity.Event;
import com.eventhub.entity.RegistrationField;
import com.eventhub.exception.ResourceNotFoundException;
import com.eventhub.repository.EventRepository;
import com.eventhub.repository.RegistrationFieldRepository;
import com.eventhub.security.OrganizationSecurityUtil;

@Service
public class RegistrationFieldService {

    private static final Set<String> ALLOWED_TYPES = Set.of(
            "TEXT", "EMAIL", "NUMBER", "DROPDOWN", "RADIO"
    );

    private final RegistrationFieldRepository fieldRepository;
    private final EventRepository eventRepository;

    public RegistrationFieldService(
            RegistrationFieldRepository fieldRepository,
            EventRepository eventRepository) {

        this.fieldRepository = fieldRepository;
        this.eventRepository = eventRepository;
    }

    // Create a registration field
    @Transactional
    public RegistrationFieldResponse createField(
            Long eventId,
            RegistrationFieldRequest request) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        Event event = eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        String fieldType = request.getFieldType()
                .trim().toUpperCase();

        if (!ALLOWED_TYPES.contains(fieldType)) {
            throw new IllegalArgumentException(
                    "Invalid field type. Allowed types: " + ALLOWED_TYPES
            );
        }

        if ("DROPDOWN".equals(fieldType)
                || "RADIO".equals(fieldType)) {

            if (request.getOptions() == null
                    || request.getOptions().isBlank()) {

                throw new IllegalArgumentException(
                        "Options are required for DROPDOWN and RADIO fields"
                );
            }

            List<String> options = Arrays.stream(
                    request.getOptions().split(",")
            )
            .map(String::trim)
            .filter(option -> !option.isEmpty())
            .distinct()
            .toList();

            if (options.isEmpty()) {
                throw new IllegalArgumentException(
                        "At least one valid option is required"
                );
            }
        }

        RegistrationField field = new RegistrationField();

        field.setEvent(event);
        field.setFieldLabel(request.getFieldLabel().trim());
        field.setFieldType(fieldType);
        field.setRequired(request.isRequired());
        field.setOptions(request.getOptions());

        field.setDisplayOrder(
                request.getDisplayOrder() != null
                        ? request.getDisplayOrder()
                        : 0
        );

        RegistrationField savedField =
                fieldRepository.save(field);

        return convertToResponse(savedField);
    }

    // Get registration fields for an authenticated organization
    @Transactional(readOnly = true)
    public List<RegistrationFieldResponse> getFields(Long eventId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        eventRepository
                .findByIdAndOrganization_Id(eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException("Event not found")
                );

        return fieldRepository
                .findAllByEvent_IdOrderByDisplayOrderAsc(eventId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Get registration fields for a public published event
    @Transactional(readOnly = true)
    public List<RegistrationFieldResponse> getPublicFields(String slug) {

        Event event = eventRepository
                .findBySlugAndStatus(slug, "PUBLISHED")
                .orElseThrow(() ->
                    new ResourceNotFoundException("Published event not found")
                );

        return fieldRepository
                .findAllByEvent_IdOrderByDisplayOrderAsc(event.getId())
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // Convert entity to response DTO
    private RegistrationFieldResponse convertToResponse(
            RegistrationField field) {

        return new RegistrationFieldResponse(
                field.getId(),
                field.getEvent().getId(),
                field.getFieldLabel(),
                field.getFieldType(),
                field.isRequired(),
                field.getOptions(),
                field.getDisplayOrder()
        );
    }

    // Update a registration field
    @Transactional
    public RegistrationFieldResponse updateField(
            Long eventId,
            Long fieldId,
            RegistrationFieldRequest request) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        RegistrationField field = fieldRepository
                .findByIdAndEvent_IdAndEvent_Organization_Id(
                        fieldId, eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                            "Registration field not found")
                );

        String fieldType = request.getFieldType()
                .trim().toUpperCase();

        if (!ALLOWED_TYPES.contains(fieldType)) {
            throw new IllegalArgumentException("Invalid field type");
        }

        if ("DROPDOWN".equals(fieldType)
                || "RADIO".equals(fieldType)) {

            if (request.getOptions() == null
                    || request.getOptions().isBlank()
                    || Arrays.stream(request.getOptions().split(","))
                            .map(String::trim)
                            .noneMatch(option -> !option.isEmpty())) {

                throw new IllegalArgumentException(
                        "Valid options are required for this field type"
                );
            }
        }

        field.setFieldLabel(request.getFieldLabel().trim());
        field.setFieldType(fieldType);
        field.setRequired(request.isRequired());
        field.setOptions(request.getOptions());

        field.setDisplayOrder(
                request.getDisplayOrder() != null
                        ? request.getDisplayOrder()
                        : 0
        );

        RegistrationField updatedField =
                fieldRepository.save(field);

        return convertToResponse(updatedField);
    }

    // Delete a registration field
    @Transactional
    public void deleteField(Long eventId, Long fieldId) {

        Long organizationId =
                OrganizationSecurityUtil.getCurrentOrganizationId();

        RegistrationField field = fieldRepository
                .findByIdAndEvent_IdAndEvent_Organization_Id(
                        fieldId, eventId, organizationId)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                            "Registration field not found")
                );

        fieldRepository.delete(field);
    }
}
