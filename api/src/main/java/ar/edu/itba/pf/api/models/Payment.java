package ar.edu.itba.pf.api.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;


@Entity
@Table(name = "project_payments")
@Getter
@Setter
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private Long amount;

    @Enumerated(EnumType.STRING)
    @JoinColumn(name = "user_payment_state", nullable = false)
    private PaymentStatus userPaymentStatus;

    @Enumerated(EnumType.STRING)
    @JoinColumn(name = "owner_payment_state", nullable = false)
    private PaymentStatus ownerPaymentStatus;
}
