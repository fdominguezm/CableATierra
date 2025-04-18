package ar.edu.itba.pf.api.config;

import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.Map;
import java.util.Optional;

@Slf4j
@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

    private final UserService userService;

    @Value("${frontend.url}")
    private String frontendUrl;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {

        OAuth2AuthenticationToken oAuth2AuthenticationToken = (OAuth2AuthenticationToken) authentication;

        String provider = oAuth2AuthenticationToken.getAuthorizedClientRegistrationId();
        DefaultOAuth2User principal = (DefaultOAuth2User) authentication.getPrincipal();
        Map<String, Object> attributes = principal.getAttributes();
        String email = attributes.getOrDefault("email", "").toString();
        String name = attributes.getOrDefault("name", "").toString();

        Optional<User> existingUser = userService.getUserByEmail(email);
        User user = existingUser.orElseGet(() -> {
            String pictureUrl = attributes.getOrDefault("picture", "").toString();
            byte[] profilePictureBytes = null;
            try (HttpClient httpClient = HttpClient.newBuilder()
                    .connectTimeout(Duration.ofSeconds(5))
                    .build()) {
                HttpRequest requestPic = HttpRequest.newBuilder()
                        .uri(URI.create(pictureUrl))
                        .GET()
                        .build();

                try {
                    HttpResponse<byte[]> responsePic = httpClient.send(requestPic, HttpResponse.BodyHandlers.ofByteArray());
                    if (responsePic.statusCode() == 200) {
                        profilePictureBytes = responsePic.body();
                    }
                } catch (IOException | InterruptedException e) {
                    log.error("Error fetching profile picture from {}", pictureUrl);
                }
            }

            User newUser = new User();
            newUser.setEmail(email);
            newUser.setName(name);
            newUser.setProvider(provider);
            newUser.setProfilePicture(profilePictureBytes);
            return userService.save(newUser);
        });

        UsernamePasswordAuthenticationToken authToken =
                new UsernamePasswordAuthenticationToken(user, null, authentication.getAuthorities());
        SecurityContextHolder.getContext().setAuthentication(authToken);

        response.sendRedirect(frontendUrl);
    }
}