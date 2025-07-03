package ar.edu.itba.pf.api.services.implementations;

import ar.edu.itba.pf.api.models.Token;
import ar.edu.itba.pf.api.services.interfaces.MailingService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

@Service
@Async
@RequiredArgsConstructor
@Transactional
public class MailingServiceImpl implements MailingService {

    private final JavaMailSender emailSender;
    private final TemplateEngine templateEngine;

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
    public void sendVerificationToken(Token verificationToken) {

        Context context = new Context();
        String verificationLink = frontendUrl + "/verify?token=" + verificationToken.getToken();
        context.setVariable("verificationLink", verificationLink);
        context.setVariable("token", verificationToken.getToken());
        String htmlContent =  templateEngine.process("verification-email", context);
        String subject = "Email Verification";

        sendHtmlEmail(verificationToken.getUser().getEmail(), subject, htmlContent);
    }

    @Override
    public void sendResetPasswordToken(Token resetPasswordToken) {
        Context context = new Context();
        String passwordLink = frontendUrl + "/password?token=" + resetPasswordToken.getToken();
        context.setVariable("passwordLink", passwordLink);
        context.setVariable("token", resetPasswordToken.getToken());
        String htmlContent =  templateEngine.process("reset-password", context);
        String subject = "Forgot Password";

        sendHtmlEmail(resetPasswordToken.getUser().getEmail(), subject, htmlContent);
    }

    private void sendHtmlEmail(String to, String subject, String html) {
        try {
            MimeMessage message = emailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(email);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(html, true);
            emailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Error sending mail", e);
        }
    }
}
