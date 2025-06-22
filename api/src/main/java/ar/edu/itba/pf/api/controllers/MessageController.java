package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.dtos.MessageDTO;
import ar.edu.itba.pf.api.exceptions.ForbiddenException;
import ar.edu.itba.pf.api.exceptions.specifics.UserNotFoundException;
import ar.edu.itba.pf.api.forms.MessageForm;
import ar.edu.itba.pf.api.forms.PageForm;
import ar.edu.itba.pf.api.models.Chat;
import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.models.PagedContent;
import ar.edu.itba.pf.api.models.User;
import ar.edu.itba.pf.api.services.interfaces.MessageService;
import ar.edu.itba.pf.api.services.interfaces.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;
    private final UserService userService;

    @GetMapping("/chats")
    public ResponseEntity<?> getChats(@Valid @ModelAttribute PageForm pageForm) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        PagedContent<Chat> chats = messageService.getChats(user, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        return ResponseEntity.ok(chats);
    }

    @GetMapping("/{participantId}")
    public ResponseEntity<?> getLastChats(@PathVariable Long participantId,
                                          @Valid @ModelAttribute PageForm pageForm) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if (participantId.equals(user.getId())){
            throw new ForbiddenException("Users cannot have chats with themselves");
        }
        User participant = userService.getUserById(participantId).orElseThrow(() -> new UserNotFoundException(participantId.toString()));
        PagedContent<Message> messages = messageService.getMessages(user, participant, pageForm.getPageOrDefault(), pageForm.getSizeOrDefault());
        List<MessageDTO> dto = messages.getContent().stream().map(MessageDTO::from).toList();
        return ResponseEntity.ok(new PagedContent<>(dto,messages.getCurrentPage(), messages.getPageSize(),  messages.getTotalPages()));
    }

    /*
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
    */
}

