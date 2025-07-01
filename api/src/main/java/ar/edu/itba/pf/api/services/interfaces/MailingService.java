package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.VerificationToken;

public interface MailingService {
    void sendSimpleMessage(String to, String subject, String text);
    void sendToken(VerificationToken verificationToken);
}
