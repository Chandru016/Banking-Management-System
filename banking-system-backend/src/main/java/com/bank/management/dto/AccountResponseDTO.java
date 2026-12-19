package com.bank.management.dto;

import com.bank.management.entity.AccountType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AccountResponseDTO {
    private String accountId; // "ACC101"
    private String customerId; // "CUS101"
    private AccountType accountType;
    private Double balance;
    private String status; // "ACTIVE"
    private LocalDateTime createDt;
}