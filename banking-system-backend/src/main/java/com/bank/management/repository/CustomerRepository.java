package com.bank.management.repository;

import com.bank.management.entity.Customers;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CustomerRepository extends JpaRepository<Customers,String> {

    List<Customers> findCustomersById(String id);

    List<Customers> id(String id);
}
