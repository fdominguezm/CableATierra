package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.models.VerificationToken;
import ar.edu.itba.pf.api.services.interfaces.MailingService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@Async
@RequiredArgsConstructor
public class MailingServiceImpl implements MailingService {

    private final JavaMailSender emailSender;

    @Value("${spring.mail.username}")
    private String email;

    @Value("${frontend.url}")
    private String frontendUrl;

    @Override
    public void sendSimpleMessage(String to, String subject, String text) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(email);
        message.setTo(to);
        message.setSubject(subject);
        message.setText(text);
        emailSender.send(message);

    }

    @Override
    public void sendToken(VerificationToken verificationToken) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(email);
        message.setTo(verificationToken.getUser().getEmail());
        message.setSubject("Verification Token");
        message.setText("Verification Token = "  + verificationToken.getToken());
        emailSender.send(message);
    }

}
