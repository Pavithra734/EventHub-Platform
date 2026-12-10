
package com.eventhub.dto;

public class RegistrationFieldResponse {

    private Long id;
    private Long eventId;
    private String fieldLabel;
    private String fieldType;
    private boolean required;
    private String options;
    private Integer displayOrder;

    public RegistrationFieldResponse(
            Long id,
            Long eventId,
            String fieldLabel,
            String fieldType,
            boolean required,
            String options,
            Integer displayOrder) {

        this.id = id;
        this.eventId = eventId;
        this.fieldLabel = fieldLabel;
        this.fieldType = fieldType;
        this.required = required;
        this.options = options;
        this.displayOrder = displayOrder;
    }

    public Long getId() {
        return id;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getFieldLabel() {
        return fieldLabel;
    }

    public String getFieldType() {
        return fieldType;
    }

    public boolean isRequired() {
        return required;
    }

    public String getOptions() {
        return options;
    }

    public Integer getDisplayOrder() {
        return displayOrder;
    }
}
