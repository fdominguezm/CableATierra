package ar.edu.itba.pf.api.services.implementations;


import ar.edu.itba.pf.api.services.interfaces.PostService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@Transactional
@RequiredArgsConstructor()
public class PostServiceImpl implements PostService {
}

