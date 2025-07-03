package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.Token;

public interface MailingService {
    void sendSimpleMessage(String to, String subject, String text);
    void sendVerificationToken(Token verificationToken);
    void sendResetPasswordToken(Token resetPasswordToken);
}
