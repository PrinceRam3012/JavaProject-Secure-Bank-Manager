package com.atm.controller;

import com.atm.dto.*;
import com.atm.model.Account;
import com.atm.model.Transaction;
import com.atm.service.AtmService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/atm")
public class AtmController {

    @Autowired
    private AtmService atmService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        System.out.println("=== LOGIN REQUEST RECEIVED ===");
        System.out.println("Request: " + (request != null ? request.toString() : "null"));

        // Validate request
        if (request == null || request.getAccountNumber() == null || request.getPin() == null) {
            System.out.println("ERROR: Request or fields are null");
            Map<String, String> error = new HashMap<>();
            error.put("message", "Account Number and PIN are required!");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        // Trim whitespace
        String accountNumber = request.getAccountNumber().trim();
        String pin = request.getPin().trim();

        System.out
                .println("Account Number (trimmed): '" + accountNumber + "' (length: " + accountNumber.length() + ")");
        System.out.println("PIN (trimmed): '" + pin + "' (length: " + pin.length() + ")");

        if (accountNumber.isEmpty() || pin.isEmpty()) {
            System.out.println("ERROR: Account number or PIN is empty after trimming");
            Map<String, String> error = new HashMap<>();
            error.put("message", "Account Number and PIN cannot be empty!");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        Account account = atmService.authenticate(accountNumber, pin);

        if (account != null) {
            System.out.println("SUCCESS: Login successful for account: " + accountNumber);
            UserResponse userResponse = new UserResponse(
                    "1",
                    "John Doe",
                    account.getAccountNumber(),
                    account.getBalance());
            return ResponseEntity.ok(userResponse);
        }

        System.out.println("ERROR: Authentication failed for account: " + accountNumber);
        Map<String, String> error = new HashMap<>();
        error.put("message", "Invalid Account Number or PIN! Please check your credentials.");
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
    }

    @GetMapping("/balance/{accountNumber}")
    public ResponseEntity<?> getBalance(@PathVariable String accountNumber) {
        Account account = atmService.getAccount(accountNumber);

        if (account == null) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Session expired. Please login again.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        Map<String, Object> response = new HashMap<>();
        response.put("balance", account.getBalance());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/deposit/{accountNumber}")
    public ResponseEntity<?> deposit(@PathVariable String accountNumber, @RequestBody AmountRequest request) {
        Account account = atmService.getAccount(accountNumber);

        if (account == null) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Session expired. Please login again.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        if (request.getAmount() <= 0) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Invalid amount! Amount must be greater than 0.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        boolean success = atmService.deposit(accountNumber, request.getAmount());

        if (success) {
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Successfully deposited $" + String.format("%.2f", request.getAmount()));
            response.put("balance", account.getBalance());
            return ResponseEntity.ok(response);
        }

        Map<String, String> error = new HashMap<>();
        error.put("message", "Deposit failed! Please try again.");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }

    @PostMapping("/withdraw/{accountNumber}")
    public ResponseEntity<?> withdraw(@PathVariable String accountNumber, @RequestBody AmountRequest request) {
        Account account = atmService.getAccount(accountNumber);

        if (account == null) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Session expired. Please login again.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        if (request.getAmount() <= 0) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Invalid amount! Amount must be greater than 0.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        if (request.getAmount() > account.getBalance()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Insufficient funds! Your balance is insufficient.");
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }

        boolean success = atmService.withdraw(accountNumber, request.getAmount());

        if (success) {
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Successfully withdrew $" + String.format("%.2f", request.getAmount()));
            response.put("balance", account.getBalance());
            return ResponseEntity.ok(response);
        }

        Map<String, String> error = new HashMap<>();
        error.put("message", "Withdrawal failed! Please try again.");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
    }

    @GetMapping("/transactions/{accountNumber}")
    public ResponseEntity<?> getTransactions(@PathVariable String accountNumber) {
        Account account = atmService.getAccount(accountNumber);

        if (account == null) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Session expired. Please login again.");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(error);
        }

        List<Transaction> transactions = atmService.getTransactions(accountNumber);
        List<TransactionResponse> transactionResponses = new java.util.ArrayList<>();
        for (int i = 0; i < transactions.size(); i++) {
            Transaction t = transactions.get(i);
            // Generate unique ID based on timestamp and index
            String id = String.valueOf(t.getTimestamp().getTime()) + "-" + i;
            transactionResponses.add(TransactionResponse.fromTransaction(t, id));
        }

        return ResponseEntity.ok(transactionResponses);
    }

    @PostMapping("/logout/{accountNumber}")
    public ResponseEntity<?> logout(@PathVariable String accountNumber) {
        atmService.logout(accountNumber);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Logged out successfully");
        return ResponseEntity.ok(response);
    }

    // Diagnostic endpoint to check if accounts are initialized
    @GetMapping("/debug/accounts")
    public ResponseEntity<?> debugAccounts() {
        Map<String, Object> debug = new HashMap<>();
        debug.put("message", "Debug endpoint - check console for account initialization logs");
        debug.put("timestamp", System.currentTimeMillis());
        return ResponseEntity.ok(debug);
    }

    // Health check endpoint
    @GetMapping("/health")
    public ResponseEntity<?> health() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("message", "Backend is running");
        health.put("timestamp", System.currentTimeMillis());
        return ResponseEntity.ok(health);
    }
}
