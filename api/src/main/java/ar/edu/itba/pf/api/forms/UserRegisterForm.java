package ar.edu.itba.pf.api.forms;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class UserRegisterForm {
    public String email;
    public String name;
    public String password;
}
