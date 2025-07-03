package ar.edu.itba.pf.api.forms;

import ar.edu.itba.pf.api.forms.validations.BiggerThan;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@BiggerThan(field = "minAmount", secondField = "maxAmount")
public class ProjectForm {

    @NotBlank
    @Size(max = 255)
    private String title;

    @NotBlank
    private String content;

    @NotBlank
    private String mercadoPagoUrl;

    @NotBlank
    @Size(max = 3)
    private String currency;

    @NotNull
    @Min(value = 1)
    private Long minAmount;

    @NotNull
    @Min(value = 1)
    private Long maxAmount;
}
