package ar.edu.itba.pf.api.forms;

import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PostFilterForm extends PageForm {

    @Min(1)
    private Long projectId;
}
