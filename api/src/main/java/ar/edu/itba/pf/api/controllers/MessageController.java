package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.exceptions.ForbiddenException;
import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.MessageForm;
import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.MessageService;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.validation.Valid;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;


import java.time.LocalDateTime;
import java.util.Optional;

@RestController
@RequestMapping("/api/messages")
@Component
@Slf4j
public class MessageController {

    private final MessageService messageService;
    private final UserService userService;

    public MessageController(MessageService messageService, UserService userService) {
        this.messageService = messageService;
        this.userService = userService;
    }

    @GetMapping("/{sender_id}")
    public ResponseEntity< PagedContent<Message>> getChat(@PathVariable("sender_id") Long senderId,
                                                           @Valid @ModelAttribute PageForm pageForm) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        if (senderId == user.getId()){
            throw new ForbiddenException("Users cannot have chats with themselves");
        }

        Optional<User> sender = userService.getUserById(senderId);

        if (sender.isEmpty()){
            throw new UserNotFoundException("Sender not found");
        }

        return ResponseEntity.ok(messageService.getChat(user.getId(), senderId, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault()));
    }

    @GetMapping
    public ResponseEntity<PagedContent<User>> getUsersThatChatted(@Valid @ModelAttribute PageForm pageForm) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();


        return ResponseEntity.ok(messageService.getUsersThatChatted(user.getId(), pageForm.getPageOrDefault(), pageForm.getSizeOrDefault()));
    }

    @PostMapping("/chat")
    public ResponseEntity<Message> getUsersThatChatted(@Valid @RequestBody MessageForm messageForm) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        if (messageForm.getSenderId() != user.getId()){
            throw new ForbiddenException("Forbidden user not the same as the message sender.");
        }

        Message message = new Message();
        message.setSenderId(messageForm.getSenderId());
        message.setReceiverId(messageForm.getReceiverId());
        message.setContent(messageForm.getMessage());
        message.setTimestamp(LocalDateTime.now());



        return ResponseEntity.ok(messageService.createMessage(message));
    }
}

