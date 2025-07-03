package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.models.Token;
import ar.edu.itba.pf.api.models.TokenType;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.repositories.interfaces.TokenRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
@SuppressWarnings({"unchecked", "all"})
public class TokenRepositoryImpl implements TokenRepository {

    @PersistenceContext
    private EntityManager entityManager;


    @Override
    public Token save(Token token) {
        return entityManager.merge(token);
    }

    @Override
    public Optional<Token> findByToken(String token) {
        return entityManager.createQuery("FROM Token WHERE token = :token", Token.class)
                .setParameter("token", token)
                .getResultStream().findFirst();
    }

    @Override
    public void delete(String token) {
        entityManager.createQuery("DELETE FROM Token WHERE token = :token")
                .setParameter("token", token)
                .executeUpdate();
    }

    @Override
    public void delete(User user, TokenType type) {
        entityManager.createQuery("DELETE FROM Token WHERE user.id = :user_id AND type = :type")
                .setParameter("user_id", user.getId())
                .setParameter("type", type)
                .executeUpdate();
    }
}
