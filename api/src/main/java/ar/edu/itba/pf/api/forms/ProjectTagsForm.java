package ar.edu.itba.pf.api.forms;

import ar.edu.itba.pf.api.forms.validations.FieldsMatch;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Setter
@Getter
@FieldsMatch(field = "newPassword", secondField = "repeatNewPassword")
public class ProjectTagsForm {

    @NotEmpty
    private List<Long> tagIds;
}
