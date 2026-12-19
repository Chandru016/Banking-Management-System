package com.bank.management.dto;

import com.bank.management.entity.AccountType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AccountRequestDTO {

    @NotBlank(message = "Customer ID is required")
    private String customerId; // e.g. "CUS101"

    @NotNull(message = "Account type is required")
    private AccountType accountType; // SAVINGS or CURRENT

    @PositiveOrZero(message = "Initial balance cannot be negative")
    private Double initialBalance;
}