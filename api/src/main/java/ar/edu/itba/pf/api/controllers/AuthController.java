package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.dtos.UserDTO;
import ar.edu.itba.pf.api.exceptions.BadRequest;
import ar.edu.itba.pf.api.exceptions.ForbiddenException;
import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.ResendTokenForm;
import ar.edu.itba.pf.api.forms.ResetPasswordForm;
import ar.edu.itba.pf.api.forms.UserLoginForm;
import ar.edu.itba.pf.api.forms.UserRegisterForm;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Collection;
import java.util.HashSet;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @ModelAttribute @Valid UserRegisterForm registerForm,
            @RequestParam(value = "image") MultipartFile image) throws IOException {

        if (image.isEmpty()) {
            throw new BadRequest("Image is empty");
        }

        User user = new User();
        user.setEmail(registerForm.getEmail());
        user.setPassword(passwordEncoder.encode(registerForm.getPassword()));
        user.setName(registerForm.getName());
        user.setProvider("local");
        user.setVerified(false);
        user.setProfilePicture(image.getBytes());
        userService.createUser(user);

        return ResponseEntity.ok().build();
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserLoginForm loginForm, HttpServletRequest request) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginForm.getEmail(), loginForm.getPassword())
        );

        User user = userService.getUserByEmail(loginForm.getEmail())
                .orElseThrow(() -> new UserNotFoundException(loginForm.getEmail()));

        if (!user.isVerified()) {
            throw new ForbiddenException("Not verified");
        }

        UsernamePasswordAuthenticationToken authToken =
                new UsernamePasswordAuthenticationToken(user, null, auth.getAuthorities());
        SecurityContextHolder.getContext().setAuthentication(authToken);

        HttpSession session = request.getSession(true); // Create session if it doesn't exist
        session.setAttribute("SPRING_SECURITY_CONTEXT", SecurityContextHolder.getContext());

        return ResponseEntity.ok(UserDTO.fromUser(user));
    }

    @PostMapping("/email/verify")
    public ResponseEntity<?> verify(@RequestParam String token, HttpServletRequest request) {
        User user = userService.verify(token).orElseThrow(() -> new BadRequest("Invalid Token"));

        Collection<GrantedAuthority> authorities = new HashSet<>();
        UsernamePasswordAuthenticationToken authToken =
                new UsernamePasswordAuthenticationToken(user, null, authorities);

        SecurityContextHolder.getContext().setAuthentication(authToken);

        HttpSession session = request.getSession(true); // Create session if it doesn't exist
        session.setAttribute("SPRING_SECURITY_CONTEXT", SecurityContextHolder.getContext());

        return ResponseEntity.ok(UserDTO.fromUser(user));
    }

    @PostMapping("/email/resend")
    public ResponseEntity<?> resend(@RequestBody ResendTokenForm tokenForm) {
        User user = userService.getUserByEmail(tokenForm.getEmail()).orElseThrow(() -> new BadRequest("Invalid Mail"));
        if (user.isVerified()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        userService.resendToken(user);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/password/reset")
    public ResponseEntity<?> resetPass(@RequestBody ResetPasswordForm form) {
        if (!userService.resetPassword(form.getToken(), passwordEncoder.encode(form.getPassword()))) {
            throw new BadRequest("Invalid Token");
        }
        return ResponseEntity.ok().build();
    }

    @PostMapping("/password/forgot")
    public ResponseEntity<?> forgotPass(@RequestBody ResendTokenForm tokenForm) {
        User user = userService.getUserByEmail(tokenForm.getEmail()).orElseThrow(() -> new BadRequest("Invalid Mail"));
        userService.resendPasswordToken(user);
        return ResponseEntity.ok().build();
    }
}