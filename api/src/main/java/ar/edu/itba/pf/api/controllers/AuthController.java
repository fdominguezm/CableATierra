package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.forms.UserLoginForm;
import ar.edu.itba.pf.api.forms.UserRegisterForm;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/auth")
public class AuthController {

    private final UserService userService;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRegisterForm registerForm) {
        if (userService.getUserByEmail(registerForm.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("User with this email already exists");
        }
        User user = new User();
        user.setEmail(registerForm.getEmail());
        user.setPassword(passwordEncoder.encode(registerForm.getPassword()));
        user.setName(registerForm.getName());
        user.setProvider("local");
        userService.save(user);

        // Auto-login after registration
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword())
        );
        SecurityContextHolder.getContext().setAuthentication(auth);

        return ResponseEntity.ok("User registered and logged in successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserLoginForm loginForm) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginForm.getEmail(), loginForm.getPassword())
        );
        SecurityContextHolder.getContext().setAuthentication(auth);
        return ResponseEntity.ok("Login successful");
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpServletRequest request, HttpServletResponse response, Authentication authentication) {
        if (authentication != null) {
            new SecurityContextLogoutHandler().logout(request, response, authentication);
        }
        return ResponseEntity.ok("Logout successful");
    }
}

//import ar.edu.itba.pf.api.config.JwtUtil;
//import ar.edu.itba.pf.api.models.User;
//import ar.edu.itba.pf.api.services.interfaces.UserService;
//import lombok.RequiredArgsConstructor;
//import org.springframework.http.ResponseEntity;
//import org.springframework.security.authentication.AuthenticationManager;
//import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
//import org.springframework.security.core.userdetails.UserDetailsService;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping("/api/auth")
//@RequiredArgsConstructor
//public class AuthController {
//    private final AuthenticationManager authenticationManager;
//    private final UserDetailsService userDetailsService;
//    private final UserService userService;
//    private final JwtUtil jwtUtil;
//    private final PasswordEncoder passwordEncoder;
//
//    @PostMapping("/register")
//    public ResponseEntity<String> register(@RequestBody AuthRequest request) {
//        if (userService.getUserByEmail(request.username()).isPresent()) {
//            return ResponseEntity.badRequest().body("Username already exists");
//        }
//
//        User user = new User();
//        user.setEmail(request.username());
//        user.setPassword(passwordEncoder.encode(request.password()));
//        user.setEmail(request.email());
//        userService.save(user);
//
//        String token = jwtUtil.generateToken(request.username());
//        return ResponseEntity.ok(token);
//    }
//
//    @PostMapping("/login")
//    public ResponseEntity<String> login(@RequestBody AuthRequest request) {
//        try {
//            authenticationManager.authenticate(
//                    new UsernamePasswordAuthenticationToken(
//                            request.username(),
//                            request.password()
//                    )
//            );
//            String token = jwtUtil.generateToken(request.username());
//            return ResponseEntity.ok(token);
//        } catch (Exception e) {
//            return ResponseEntity.badRequest().body("Invalid credentials");
//        }
//    }
//}
//
//record AuthRequest(String username, String password, String email) {}