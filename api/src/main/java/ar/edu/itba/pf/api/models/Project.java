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
    private String currency;
    private Double minAmount;
    private Double maxAmount;

    @Lob
    @Column(name = "title_image")
    private String titleImage;

    @Column(name = "creator_id")
    private Long creatorId;

}