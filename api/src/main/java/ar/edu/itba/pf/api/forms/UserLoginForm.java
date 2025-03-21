package ar.edu.itba.pf.api.forms;

import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
public class UserLoginForm {
    public String email;
    public String password;
}
