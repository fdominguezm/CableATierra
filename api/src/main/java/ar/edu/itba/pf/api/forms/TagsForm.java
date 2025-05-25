package ar.edu.itba.pf.api.forms;

import ar.edu.itba.pf.api.forms.validations.FieldsMatch;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Setter
@Getter
public class TagsForm {

    @NotEmpty
    private List<Long> tagIds;
}
