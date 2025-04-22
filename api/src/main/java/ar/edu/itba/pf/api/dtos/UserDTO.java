package ar.edu.itba.pf.api.dtos;

import ar.edu.itba.pf.api.models.User;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private byte[] profilePicture;
    private String provider;

    public static UserDTO fromUser(User user){
        UserDTO userDTO = new UserDTO();

        userDTO.setId(user.getId());
        userDTO.setEmail(user.getEmail());
        userDTO.setName(user.getName());
        userDTO.setProfilePicture(user.getProfilePicture());
        userDTO.setProvider(user.getProvider());

        return userDTO;
    }
}
