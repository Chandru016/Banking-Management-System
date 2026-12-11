package com.bank.management.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TransferRequestDTO {

    @NotBlank(message = "Source account ID is required")
    private String fromAccountId; // e.g. "ACC101"

    @NotBlank(message = "Destination account ID is required")
    private String toAccountId; // e.g. "ACC102"

    @NotNull(message = "Amount is required")
    @Positive(message = "Transfer amount must be greater than zero")
    private Double amount;

    private String description;
}