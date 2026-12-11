package com.bank.management.controller;

import com.bank.management.dto.DashboardStatsDTO;
import com.bank.management.repository.AccountRepository;
import com.bank.management.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getStats() {
        long totalAccounts = accountRepository.count();
        long totalCustomers = customerRepository.count();
        return ResponseEntity.ok(new DashboardStatsDTO(totalAccounts, totalCustomers));
    }
}