package com.bank.management.controller;

import com.bank.management.dto.DepositWithdrawRequestDTO;
import com.bank.management.dto.PaginatedResponseDTO;
import com.bank.management.dto.TransactionResponseDTO;
import com.bank.management.dto.TransferRequestDTO;
import com.bank.management.service.TransactionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    // 1. Deposit
    @PostMapping("/deposit")
    public ResponseEntity<TransactionResponseDTO> deposit(@Valid @RequestBody DepositWithdrawRequestDTO request) {
        return ResponseEntity.ok(transactionService.deposit(request));
    }

    // 2. Withdraw
    @PostMapping("/withdraw")
    public ResponseEntity<TransactionResponseDTO> withdraw(@Valid @RequestBody DepositWithdrawRequestDTO request) {
        return ResponseEntity.ok(transactionService.withdraw(request));
    }

    // 3. Transfer
    @PostMapping("/transfer")
    public ResponseEntity<TransactionResponseDTO> transfer(@Valid @RequestBody TransferRequestDTO request) {
        return ResponseEntity.ok(transactionService.transfer(request));
    }

    // 4. Get All Transactions Paginated
    @GetMapping
    public ResponseEntity<PaginatedResponseDTO<TransactionResponseDTO>> getAllTransactions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return ResponseEntity.ok(transactionService.getAllTransactionsPaginated(page, size));
    }

    // 5. Get Transactions by Account ID
    @GetMapping("/account/{accountId}")
    public ResponseEntity<List<TransactionResponseDTO>> getTransactionsByAccountId(@PathVariable String accountId) {
        return ResponseEntity.ok(transactionService.getTransactionByAccountId(accountId));
    }
}