package ar.edu.itba.pf.api.models;

import ar.edu.itba.pf.api.dtos.MessageDTO;
import ar.edu.itba.pf.api.dtos.UserDTO;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@AllArgsConstructor
public class Chat {
    UserDTO participant;
    MessageDTO message;
}