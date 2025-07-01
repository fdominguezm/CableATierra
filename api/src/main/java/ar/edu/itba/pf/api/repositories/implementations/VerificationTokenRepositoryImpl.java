package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.VerificationToken;
import ar.edu.itba.pf.api.repositories.interfaces.VerificationTokenRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
@SuppressWarnings({"unchecked", "all"})
public class VerificationTokenRepositoryImpl implements VerificationTokenRepository {

    @PersistenceContext
    private EntityManager entityManager;


    @Override
    public VerificationToken save(VerificationToken verificationToken) {
        return entityManager.merge(verificationToken);
    }

    @Override
    public Optional<VerificationToken> findByToken(String token) {
        return entityManager.createQuery("FROM VerificationToken WHERE token = :token", VerificationToken.class)
                .setParameter("token", token)
                .getResultStream().findFirst();
    }

    @Override
    public void delete(String token) {
        entityManager.createQuery("DELETE FROM VerificationToken WHERE token = :token")
                .setParameter("token", token)
                .executeUpdate();
    }

    @Override
    public void delete(User user) {
        entityManager.createQuery("DELETE FROM VerificationToken WHERE user.id = :user_id")
                .setParameter("user_id", user.getId())
                .executeUpdate();
    }
}
