package ar.edu.itba.pf.api.models;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserDebt {

    Long debt;
    Boolean paymentPendingConfirmationFromOwner;
}
