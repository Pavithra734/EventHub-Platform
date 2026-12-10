
package com.eventhub.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendRegistrationConfirmation(
            String recipientEmail,
            String participantName,
            String eventTitle,
            String ticketCategory) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(recipientEmail);
        message.setSubject("Event Registration Confirmed - " + eventTitle);

        message.setText(
                "Hello " + participantName + ",\n\n"
                + "Your registration is confirmed!\n\n"
                + "Event: " + eventTitle + "\n"
                + "Ticket Category: " + ticketCategory + "\n\n"
                + "Thank you for registering with EventHub.\n\n"
                + "Regards,\nEventHub Team"
        );

        mailSender.send(message);
    }
}
