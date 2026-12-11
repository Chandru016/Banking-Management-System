package com.bank.management.repository;

import com.bank.management.entity.Accounts;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AccountRepository extends JpaRepository<Accounts,String> {
    List<Accounts> findByCustomerId(String customerId);
}
