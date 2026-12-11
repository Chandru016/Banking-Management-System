package com.bank.management.repository;

import com.bank.management.sequence.AccountSequence;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountSequenceRepository extends JpaRepository<AccountSequence,String> {

}
