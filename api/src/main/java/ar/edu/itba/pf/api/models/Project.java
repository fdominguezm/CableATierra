package ar.edu.itba.pf.api.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "projects")
@Getter
@Setter
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private String content;
    private String mercadoPagoUrl;
    private String currency;
    @Column(name = "min_amount")
    private Long minAmount;
    @Column(name = "max_amount")
    private Long maxAmount;

    @Column(name = "title_image")
    private byte[] titleImage;

    @Column(name = "creator_id")
    private Long creatorId;

}