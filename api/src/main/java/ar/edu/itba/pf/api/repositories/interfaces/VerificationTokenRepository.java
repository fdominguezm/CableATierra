package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.VerificationToken;

import java.util.Optional;

public interface VerificationTokenRepository {
    VerificationToken save(VerificationToken verificationToken);
    Optional<VerificationToken> findByToken(String token);
    void delete(String token);
    void delete(User user);
}
