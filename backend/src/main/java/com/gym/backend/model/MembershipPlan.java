package com.gym.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "membership_plans")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MembershipPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name; // Basic, Standard, Premium

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private String duration; // Monthly, Quarterly, Yearly

    private String features; // Comma separated list of features
}
