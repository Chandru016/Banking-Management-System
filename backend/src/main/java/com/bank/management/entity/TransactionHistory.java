package com.bank.management.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "transaction_history")
public class TransactionHistory {

    @Id
    private String transactionId;

    // Many transaction history belong to one account
    @ManyToOne
    @JoinColumn(name = "account_id",referencedColumnName = "accountId")
    private Accounts account;

    private String toAccountId;

    @Enumerated(EnumType.STRING)
    private TransactionType transactionType;

    private Double amount;
    private String description;
    private LocalDateTime timestamp;



}
