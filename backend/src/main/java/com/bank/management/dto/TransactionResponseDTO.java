package com.bank.management.dto;

import com.bank.management.entity.TransactionType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransactionResponseDTO {
    private String transactionId; // "TXN101"
    private String accountId;
    private String toAccountId;
    private TransactionType transactionType; // DEPOSIT, WITHDRAW, TRANSFER
    private Double amount;
    private String description;
    private LocalDateTime timestamp;
}