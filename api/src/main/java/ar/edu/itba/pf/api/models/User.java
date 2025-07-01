package ar.edu.itba.pf.api.models;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;


@Entity
@Table(name = "users")
@Getter
@Setter
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column (name = "name", nullable = false)
    private String name;

    @Column (name = "email", nullable = false)
    private String email;

    @Column (name = "password")
    private String password;

    @Column (name = "provider", nullable = false)
    private String provider;

    @Column(name = "profile_picture")
    private byte[] profilePicture;  // Storing image as BLOB

    @Column(nullable = false)
    private boolean verified;

}
