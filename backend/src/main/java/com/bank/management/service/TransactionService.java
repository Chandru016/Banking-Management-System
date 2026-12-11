package com.bank.management.service;

import com.bank.management.dto.DepositWithdrawRequestDTO;
import com.bank.management.dto.TransactionResponseDTO;
import com.bank.management.dto.TransferRequestDTO;
import com.bank.management.entity.Accounts;
import com.bank.management.entity.TransactionHistory;
import com.bank.management.entity.TransactionType;
import com.bank.management.repository.AccountRepository;
import com.bank.management.repository.TransactionHistoryRepository;
import org.springframework.transaction.annotation.Transactional;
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
public class TransactionService {

    @Autowired
    private AccountRepository accountRepository;
    @Autowired
    private TransactionHistoryRepository transactionHistoryRepository;
    @Autowired
    private TransactionSequenceService transactionSequenceService;

    // 1. DEPOSIT MONEY
    @Transactional
    public TransactionResponseDTO deposit(DepositWithdrawRequestDTO request){

        if(request.getAmount()<=0){
            throw new RuntimeException("Deposit amount must be greater tha zero"+request.getAmount());
        }

        Accounts account = accountRepository.findById(request.getAccountId())
                .orElseThrow(()-> new RuntimeException("Account not found with ID: "+request.getAccountId()));

        account.setBalance(account.getBalance()+request.getAmount());
        accountRepository.save(account);

        // Save Transaction History
       TransactionHistory history  = new TransactionHistory();
       history.setTransactionId(transactionSequenceService.generateTransactionId());
       history.setAccount(account);
       history.setToAccountId(null);
       history.setTransactionType(TransactionType.DEPOSIT);
       history.setAmount(request.getAmount());
       history.setDescription(request.getDescription() != null ? request.getDescription() : "Deposit");
       history.setTimestamp(LocalDateTime.now());

       TransactionHistory saved = transactionHistoryRepository.save(history);

        return mapToResponse(saved);
    }

    // 2.Withdraw
    @Transactional
    public TransactionResponseDTO withdraw(DepositWithdrawRequestDTO request){

        if(request.getAmount()<=0){
            throw new RuntimeException("Withdrawal amount must be greater than zero.");
        }

        Accounts account = accountRepository.findById(request.getAccountId())
                .orElseThrow(()-> new RuntimeException("Account not found with ID: "+request.getAccountId()));

        if(account.getBalance()< request.getAmount()){
            throw new RuntimeException("Insufficient balance! Available balance is: $" + account.getBalance());
        }

        // Deduct the balance
        account.setBalance(account.getBalance() - request.getAmount());
        accountRepository.save(account);

        // Save into Transaction History
        TransactionHistory history = new TransactionHistory();
        history.setTransactionId(transactionSequenceService.generateTransactionId());
        history.setAccount(account);
        history.setAmount(request.getAmount());
        history.setToAccountId(null);
        history.setTransactionType(TransactionType.WITHDRAW);
        history.setDescription(request.getDescription() != null ? request.getDescription() : "Withdrawal");
        history.setTimestamp(LocalDateTime.now());

       TransactionHistory saved = transactionHistoryRepository.save(history);
        return mapToResponse(saved);
    }


    // Transfer - > fromacc ,toacc
    @Transactional
    public TransactionResponseDTO transfer(TransferRequestDTO request){

        if(request.getAmount()<=0){
            throw new RuntimeException("Transfer amount must be greater than zero");
        }
        if(request.getFromAccountId().equalsIgnoreCase(request.getToAccountId())){
            throw new RuntimeException("Cannot transfer money to same acount");
        }

        Accounts fromAccount = accountRepository.findById(request.getFromAccountId())
                .orElseThrow(()->
                        new RuntimeException("From account not found with ID: "+request.getFromAccountId()));

        Accounts toAccount = accountRepository.findById(request.getToAccountId())
                .orElseThrow(()->
                        new RuntimeException("To account not found with ID: "+request.getToAccountId()));

        // Check sufficient balance in form account
        if(fromAccount.getBalance() < request.getAmount()){
            throw new RuntimeException("Insufficient balance in source account! Available: $"+
                    fromAccount.getBalance());
        }

        // Transfer the money fromAccount to toAccount
        fromAccount.setBalance(fromAccount.getBalance() - request.getAmount());
        toAccount.setBalance(toAccount.getBalance()+ request.getAmount());

        accountRepository.save(fromAccount);
        accountRepository.save(toAccount);

        // Record the Transaction History
        TransactionHistory history = new TransactionHistory();
        history.setTransactionId(transactionSequenceService.generateTransactionId());
        history.setAccount(fromAccount);
        history.setToAccountId(toAccount.getAccountId());
        history.setAmount(request.getAmount());
        history.setTransactionType(TransactionType.TRANSFER);
        history.setDescription(request.getDescription()
                != null ? request.getDescription() : "Transfer to " + toAccount.getAccountId());
        history.setTimestamp(LocalDateTime.now());

        TransactionHistory saved = transactionHistoryRepository.save(history);
        return mapToResponse(saved);
    }

    // 4.Get all Transactions
    public List<TransactionResponseDTO> getAllTransaction(){
        return transactionHistoryRepository.findAllByOrderByTimestampDesc().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // 5.Get transaction for specific account
    public List<TransactionResponseDTO> getTransactionByAccountId(String accountId){

        if(!accountRepository.existsById(accountId)){
            throw new RuntimeException("Account not found with ID: "+ accountId);
        }

        return transactionHistoryRepository.findByAccountIdOrToAccountIdOrderByTimestampDesc(accountId,accountId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Paginated Get All Transactions
    public PaginatedResponseDTO<TransactionResponseDTO> getAllTransactionsPaginated(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<TransactionHistory> transactionPage = transactionHistoryRepository.findAllByOrderByTimestampDesc(pageable);
        List<TransactionResponseDTO> dtoList = transactionPage.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        return new PaginatedResponseDTO<>(
                dtoList,
                transactionPage.getNumber(),
                transactionPage.getSize(),
                transactionPage.getTotalElements(),
                transactionPage.getTotalPages(),
                transactionPage.isLast(),
                transactionPage.isFirst()
        );
    }
    
    // Convert the entiy to Transaction response DTO
    private TransactionResponseDTO mapToResponse(TransactionHistory history) {
        return new TransactionResponseDTO(
                history.getTransactionId(),
                history.getAccount().getAccountId(),
                history.getToAccountId(),
                history.getTransactionType(),
                history.getAmount(),
                history.getDescription(),
                history.getTimestamp()
        );
    }




}
