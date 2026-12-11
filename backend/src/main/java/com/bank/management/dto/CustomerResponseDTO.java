package com.bank.management.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CustomerResponseDTO {
    private String id; // "CUS101"
    private String name;
    private String email;
    private String phone;
    private String address;
    private LocalDateTime createdDate;
}