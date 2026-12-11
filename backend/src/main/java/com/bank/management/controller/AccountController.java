package com.bank.management.controller;

import com.bank.management.dto.AccountRequestDTO;
import com.bank.management.dto.AccountResponseDTO;
import com.bank.management.dto.PaginatedResponseDTO;
import com.bank.management.service.AccountService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    @Autowired
    private AccountService accountService;

    // 1. Create Account
    @PostMapping
    public ResponseEntity<AccountResponseDTO> createAccount(@Valid @RequestBody AccountRequestDTO request) {
        AccountResponseDTO response = accountService.createAccount(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // 2. Get All Accounts with Paginated
    @GetMapping
    public ResponseEntity<PaginatedResponseDTO<AccountResponseDTO>> getAllAccounts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return ResponseEntity.ok(accountService.getAllAccountsPaginated(page, size));
    }

    // 3. Get All Accounts Unpaginated - helpful for dropdowns
    @GetMapping("/all")
    public ResponseEntity<List<AccountResponseDTO>> getAllAccountsList() {
        return ResponseEntity.ok(accountService.getAllAccounts());
    }

    // 4. Get Account by Account ID
    @GetMapping("/{id}")
    public ResponseEntity<AccountResponseDTO> getAccountById(@PathVariable String id) {
        return ResponseEntity.ok(accountService.getAccountById(id));
    }

    // 5. Get All Accounts for a Customer
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<AccountResponseDTO>> getAccountsByCustomer(@PathVariable String customerId) {
        return ResponseEntity.ok(accountService.getAccountsByCustomerId(customerId));
    }

    // 6. Delete / Close Account
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAccount(@PathVariable String id) {
        accountService.deleteAccount(id);
        return ResponseEntity.ok("Account closed successfully with ID: " + id);
    }
}