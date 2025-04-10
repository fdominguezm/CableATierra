package ar.edu.itba.pf.api.repositories.implementations;

import ar.edu.itba.pf.api.repositories.interfaces.PostRepository;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import org.springframework.stereotype.Repository;

@Repository
public class PostRepositoryImpl implements PostRepository {

    @PersistenceContext
    private EntityManager entityManager;


}
