package com.bank.management.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name="customers")
public class Customers {

    @Id
    private String id;
    @NotBlank(message = "Name is required")
    private String name;
    private String email;
    private String phone;
    private String address;
    private LocalDateTime createdDate;

    @OneToMany(mappedBy = "customer")
    private List<Accounts> accounts;




}
