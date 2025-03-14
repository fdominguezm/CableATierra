package ar.edu.itba.pf.api.repositories.interfaces;

import ar.edu.itba.pf.api.models.Payment;
import ar.edu.itba.pf.api.models.User;

import java.util.List;

public interface ProjectRepository {
    List<User> findProjectMembers(Long projectId);
    List<User> findProjectFollowers(Long projectId);
    List<Payment> findProjectPayments(Long projectId);
    List<Long> findProjectImages(Long projectId);
}
