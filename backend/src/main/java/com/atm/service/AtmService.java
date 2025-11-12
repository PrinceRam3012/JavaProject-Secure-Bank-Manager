package com.atm.service;

import com.atm.model.Account;
import com.atm.model.Transaction;
import com.atm.repository.AccountRepository;
import com.atm.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AtmService {

    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    // Store active sessions (accountNumber -> Account) - in-memory for session
    // management
    private Map<String, Account> activeSessions = new ConcurrentHashMap<>();

    public Account authenticate(String accountNumber, String pin) {
        System.out.println("=== AUTHENTICATION ATTEMPT ===");
        System.out.println("Account Number: '" + accountNumber + "'");
        System.out.println("PIN: '" + pin + "'");

        if (accountNumber == null || pin == null) {
            System.out.println("ERROR: accountNumber or pin is null");
            return null;
        }

        // Trim whitespace from inputs
        accountNumber = accountNumber.trim();
        pin = pin.trim();

        // Find account in database
        Account account = accountRepository.findByAccountNumber(accountNumber).orElse(null);

        if (account == null) {
            System.out.println("ERROR: Account not found for account number: '" + accountNumber + "'");
            return null;
        }

        System.out.println("Account found. Account Number: " + account.getAccountNumber());
        System.out.println("Account Balance: $" + account.getBalance());
        System.out.println("Validating PIN...");
        System.out.println("Entered PIN: '" + pin + "' (length: " + pin.length() + ")");

        boolean pinValid = account.validatePin(pin);
        System.out.println("PIN validation result: " + pinValid);

        if (!pinValid) {
            System.out.println("ERROR: Invalid PIN for account: " + accountNumber);
            return null;
        }

        // Create a session (store in memory for quick access)
        activeSessions.put(accountNumber, account);
        System.out.println("SUCCESS: Authentication successful for account: " + accountNumber);
        return account;
    }

    public Account getAccount(String accountNumber) {
        // First check active sessions
        Account account = activeSessions.get(accountNumber);
        if (account != null) {
            // Refresh from database to get latest balance
            return accountRepository.findByAccountNumber(accountNumber).orElse(null);
        }
        return null;
    }

    @Transactional
    public boolean deposit(String accountNumber, double amount) {
        Account account = getAccount(accountNumber);
        if (account != null && amount > 0) {
            boolean success = account.deposit(amount);
            if (success) {
                // Save account with updated balance
                accountRepository.save(account);
                // Transactions are saved automatically via cascade
                System.out.println("Deposit successful: $" + amount + " to account " + accountNumber);
                return true;
            }
        }
        return false;
    }

    @Transactional
    public boolean withdraw(String accountNumber, double amount) {
        Account account = getAccount(accountNumber);
        if (account != null && amount > 0 && amount <= account.getBalance()) {
            boolean success = account.withdraw(amount);
            if (success) {
                // Save account with updated balance
                accountRepository.save(account);
                // Transactions are saved automatically via cascade
                System.out.println("Withdrawal successful: $" + amount + " from account " + accountNumber);
                return true;
            }
        }
        return false;
    }

    public List<Transaction> getTransactions(String accountNumber) {
        Account account = getAccount(accountNumber);
        if (account != null) {
            // Get last 5 transactions from database
            List<Transaction> transactions = transactionRepository
                    .findByAccountNumberOrderByTimestampDesc(accountNumber);
            int size = transactions.size();
            int end = Math.min(5, size);
            if (size > 0) {
                return transactions.subList(0, end);
            }
            return List.of();
        }
        return List.of();
    }

    public void logout(String accountNumber) {
        activeSessions.remove(accountNumber);
        System.out.println("Logged out account: " + accountNumber);
    }
}
