package com.bank.management.repository;

import com.bank.management.sequence.CustomerSequence;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerSequenceRepository extends JpaRepository<CustomerSequence,String> {

}
