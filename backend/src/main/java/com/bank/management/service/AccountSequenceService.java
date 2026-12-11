package com.bank.management.service;

import com.bank.management.repository.AccountSequenceRepository;
import com.bank.management.sequence.AccountSequence;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AccountSequenceService {

    @Autowired
    private AccountSequenceRepository accountSequenceRepository;

    public  synchronized String generateAccountId(){
        AccountSequence seq = accountSequenceRepository.findById("ACCOUNT")
                .orElseThrow(() -> new RuntimeException("Account sequence not found in DB"));

        seq.setCurrentValue(seq.getCurrentValue()+1);
        accountSequenceRepository.save(seq);
        return  "ACC"+seq.getCurrentValue();
    }
}
