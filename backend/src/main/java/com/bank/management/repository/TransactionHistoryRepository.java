package com.bank.management.repository;

import com.bank.management.entity.TransactionHistory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TransactionHistoryRepository extends JpaRepository<TransactionHistory, String> {

    // Using @Query is 100% safe, clean, and avoids any naming confusion:
    @Query("SELECT t FROM TransactionHistory t WHERE t.account.accountId = :accountId OR t.toAccountId = :toAccountId ORDER BY t.timestamp DESC")
    List<TransactionHistory> findByAccountIdOrToAccountIdOrderByTimestampDesc(
            @Param("accountId") String accountId,
            @Param("toAccountId") String toAccountId
    );

    // Find all transactions ordered by newest first
    List<TransactionHistory> findAllByOrderByTimestampDesc();

    Page<TransactionHistory> findAllByOrderByTimestampDesc(Pageable pageable);
}