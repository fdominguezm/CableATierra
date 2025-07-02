package ar.edu.itba.pf.api.forms;

import ar.edu.itba.pf.api.forms.validations.FieldsMatch;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@FieldsMatch(field = "password", secondField = "repeatPassword")
public class ResetPasswordForm {

    @NotBlank(message = "Token is required")
    public String token;

    @NotBlank(message = "Password is required")
    @Size(min = 8, max = 50, message = "Password must be between 8 and 50 characters")
    public String password;

    @NotBlank(message = "Repeat Password is required")
    @Size(min = 8, max = 50, message = "Password must be between 8 and 50 characters")
    public String repeatPassword;
}
