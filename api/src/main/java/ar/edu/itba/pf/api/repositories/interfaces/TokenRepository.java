package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Token;
import ar.edu.itba.pf.api.models.TokenType;
import ar.edu.itba.pf.api.models.User;

import java.util.Optional;

public interface TokenRepository {
    Token save(Token token);
    Optional<Token> findByToken(String token);
    void delete(String token);
    void delete(User user, TokenType type);
}
