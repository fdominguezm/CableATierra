package ar.edu.itba.pf.api.controllers;

import ar.edu.itba.pf.api.models.Message;
import ar.edu.itba.pf.api.services.interfaces.MessageService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/messages")
@Component
@Slf4j
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @GetMapping("/chat")
    public List<Message> getChat(@RequestParam Long userId, @RequestParam Long senderId) {
        return messageService.getChat(userId, senderId);
    }
}

