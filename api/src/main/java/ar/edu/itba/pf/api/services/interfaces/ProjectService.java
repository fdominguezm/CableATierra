package ar.edu.itba.pf.api.services.interfaces;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.models.Payment;
import java.util.List;

public interface ProjectService {
    List<User> getProjectMembers(Long projectId);
    List<User> getProjectFollowers(Long projectId);
    List<Payment> getProjectPayments(Long projectId);
    List<Long> getProjectImages(Long projectId);
}

