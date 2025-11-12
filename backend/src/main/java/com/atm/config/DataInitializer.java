package com.atm.config;

import com.atm.model.Account;
import com.atm.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private AccountRepository accountRepository;

    @Override
    public void run(String... args) throws Exception {
        System.out.println("\n========================================");
        System.out.println("=== INITIALIZING DATABASE ACCOUNTS ===");
        System.out.println("========================================\n");

        // Check if accounts already exist
        if (accountRepository.findByAccountNumber("1111").isEmpty()) {
            Account demoAccount1 = new Account("1111", "1111", 5000.00);
            accountRepository.save(demoAccount1);
            System.out.println("✓ Created account: 1111 with PIN: 1111, Balance: $5000.00");
        } else {
            System.out.println("✓ Account 1111 already exists");
        }

        if (accountRepository.findByAccountNumber("2222").isEmpty()) {
            Account demoAccount2 = new Account("2222", "2222", 3000.00);
            accountRepository.save(demoAccount2);
            System.out.println("✓ Created account: 2222 with PIN: 2222, Balance: $3000.00");
        } else {
            System.out.println("✓ Account 2222 already exists");
        }

        long accountCount = accountRepository.count();
        System.out.println("\n=== DATABASE INITIALIZED ===");
        System.out.println("Total accounts in database: " + accountCount);
        System.out.println("========================================\n");
    }
}

