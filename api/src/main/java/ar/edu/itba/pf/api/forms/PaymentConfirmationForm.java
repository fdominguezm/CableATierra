package ar.edu.itba.pf.api.forms;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaymentConfirmationForm {

    @NotNull
    @Min(1)
    Long amount;

    @NotNull
    Long userId;

}
