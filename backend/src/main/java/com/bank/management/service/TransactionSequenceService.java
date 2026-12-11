package com.bank.management.service;

import com.bank.management.repository.TransactionSequenceRepository;
import com.bank.management.sequence.TransactionSequence;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TransactionSequenceService {

    @Autowired
    private TransactionSequenceRepository transactionSequenceRepository;

    public synchronized String generateTransactionId(){
        TransactionSequence seq = transactionSequenceRepository.findById("TRANSACTION")
                .orElseThrow(()->new RuntimeException("Transaction sequence not found in DB"));

        seq.setCurrentValue(seq.getCurrentValue()+1);
        transactionSequenceRepository.save(seq);
        return "TXN" + seq.getCurrentValue();
    }
}
