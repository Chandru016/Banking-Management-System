package com.bank.management.controller;

import com.bank.management.dto.CustomerRequestDTO;
import com.bank.management.dto.CustomerResponseDTO;
import com.bank.management.dto.PaginatedResponseDTO;
import com.bank.management.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    // 1. Create a Customer
    @PostMapping
    public ResponseEntity<CustomerResponseDTO> createCustomer(@Valid @RequestBody CustomerRequestDTO request) {
        CustomerResponseDTO response = customerService.createCustomer(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // 2. Get All Customers with Paginated
    @GetMapping
    public ResponseEntity<PaginatedResponseDTO<CustomerResponseDTO>> getAllCustomers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size) {
        return ResponseEntity.ok(customerService.getAllCustomersPaginated(page, size));
    }

    // 3. Get All Customers Unpaginated - helpful for dropdown lists in forms
    @GetMapping("/all")
    public ResponseEntity<List<CustomerResponseDTO>> getAllCustomersList() {
        return ResponseEntity.ok(customerService.getAllCustomers());
    }

    // 4. Get Customer by ID 
    @GetMapping("/{id}")
    public ResponseEntity<CustomerResponseDTO> getCustomerById(@PathVariable String id) {
        return ResponseEntity.ok(customerService.getCustomerById(id));
    }

    // 5. Update Customer
    @PutMapping("/{id}")
    public ResponseEntity<CustomerResponseDTO> updateCustomer(
            @PathVariable String id,
            @Valid @RequestBody CustomerRequestDTO request) {
        return ResponseEntity.ok(customerService.updateCustomer(id, request));
    }

    // 6. Delete Customer
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCustomer(@PathVariable String id) {
        customerService.deleteCustomer(id);
        return ResponseEntity.ok("Customer deleted successfully with ID: " + id);
    }
}