package com.bank.management.repository;

import com.bank.management.sequence.TransactionSequence;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionSequenceRepository  extends JpaRepository<TransactionSequence,String> {

}
