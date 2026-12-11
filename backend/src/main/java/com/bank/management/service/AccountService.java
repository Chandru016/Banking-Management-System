package com.bank.management.service;

import com.bank.management.dto.AccountRequestDTO;
import com.bank.management.dto.AccountResponseDTO;
import com.bank.management.entity.Accounts;
import com.bank.management.entity.Customers;
import com.bank.management.repository.AccountRepository;
import com.bank.management.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import com.bank.management.dto.PaginatedResponseDTO;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AccountService {

    @Autowired
    private CustomerRepository customerRepository;
    @Autowired
    private AccountRepository accountRepository;
    @Autowired
    private AccountSequenceService accountSequenceService;

    // 2.Create account for customer
    public AccountResponseDTO createAccount(AccountRequestDTO request){

        // Check whether customer is exist or not
        Customers customer = customerRepository.findById(request.getCustomerId())
                .orElseThrow(()-> new RuntimeException("Customer Id not found: "+request.getCustomerId()));

         Accounts account = new Accounts();
         account.setAccountId(accountSequenceService.generateAccountId());
         account.setCustomer(customer);
         account.setAccountType(request.getAccountType());
         account.setBalance(request.getInitialBalance() != null ? request.getInitialBalance() :0.0 );
         account.setStatus("ACTIVE");
         account.setCreateDt(LocalDateTime.now());

         Accounts saved = accountRepository.save(account);

        return mapToResponse(saved);
    }

    // 2.Get all accounts
    public List<AccountResponseDTO> getAllAccounts(){

         return accountRepository.findAll().stream()
                 .map(this::mapToResponse)
                 .collect(Collectors.toList());
    }

    // 3. Get by Account ID
    public AccountResponseDTO getAccountById(String id){
        Accounts account = accountRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Account not found with ID: "+id));
        return mapToResponse(account);
    }

    // 4. Get All customer belonging to the one customer
    public  List<AccountResponseDTO> getAccountsByCustomerId(String customerId){

        // Check the customer is already exist
        if(!customerRepository.existsById(customerId)){
            throw  new RuntimeException("Customer not found with ID: "+customerId);
        }

        return accountRepository.findByCustomerId(customerId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // 5.Delete account
    public void deleteAccount(String accountId){

        Accounts account = accountRepository.findById(accountId)
                .orElseThrow(()-> new RuntimeException("Account not fount with ID: "+accountId));

        if(account.getBalance() > 0 ){
            throw new RuntimeException("Cannot delete account with remaining balance:"+
                    + account.getBalance() + ". Please withdraw all funds first.");
        }

        accountRepository.delete(account);
    }

    // Paginated Get All Accounts
    public PaginatedResponseDTO<AccountResponseDTO> getAllAccountsPaginated(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Accounts> accountPage = accountRepository.findAll(pageable);
        List<AccountResponseDTO> dtoList = accountPage.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        return new PaginatedResponseDTO<>(
                dtoList,
                accountPage.getNumber(),
                accountPage.getSize(),
                accountPage.getTotalElements(),
                accountPage.getTotalPages(),
                accountPage.isLast(),
                accountPage.isFirst()
        );
    }

    // Convert the Account entity to Account response DTO
    public AccountResponseDTO mapToResponse(Accounts accounts){
        return  new AccountResponseDTO(
                accounts.getAccountId(),
                accounts.getCustomer().getId(),
                accounts.getAccountType(),
                accounts.getBalance(),
                accounts.getStatus(),
                accounts.getCreateDt()
        );
    }

}
