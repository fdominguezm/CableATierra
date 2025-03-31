package ar.edu.itba.pf.api.forms;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class ProjectMembersForm {

    @NotEmpty
    private List<Long> memberIds;
}
