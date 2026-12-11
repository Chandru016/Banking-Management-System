package com.bank.management.service;

import com.bank.management.repository.AccountSequenceRepository;
import com.bank.management.repository.CustomerSequenceRepository;
import com.bank.management.repository.TransactionSequenceRepository;
import com.bank.management.sequence.CustomerSequence;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@AllArgsConstructor
@NoArgsConstructor
@Service
public class CustomerSequenceService {

    @Autowired
    private CustomerSequenceRepository customerSequenceRepository;

    public synchronized  String generateCustomerId(){

        CustomerSequence seq = customerSequenceRepository.findById("CUSTOMER")
                .orElseThrow(() -> new RuntimeException("Customer sequence not found in DB"));

        seq.setCurrentValue(seq.getCurrentValue()+1);
        customerSequenceRepository.save(seq);

        return "CUS"+seq.getCurrentValue();
    }
}
