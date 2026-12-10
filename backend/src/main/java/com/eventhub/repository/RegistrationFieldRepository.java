
package com.eventhub.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.eventhub.entity.RegistrationField;

@Repository
public interface RegistrationFieldRepository
        extends JpaRepository<RegistrationField, Long> {

    List<RegistrationField> findAllByEvent_IdOrderByDisplayOrderAsc(
            Long eventId
    );

    Optional<RegistrationField>
    findByIdAndEvent_IdAndEvent_Organization_Id(
            Long fieldId,
            Long eventId,
            Long organizationId
    );
}
