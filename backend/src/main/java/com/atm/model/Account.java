package com.atm.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "accounts")
public class Account {
    @Id
    @Column(name = "account_number", unique = true, nullable = false, length = 20)
    private String accountNumber;

    @Column(name = "pin", nullable = false, length = 10)
    private String pin;

    @Column(name = "balance", nullable = false)
    private double balance;

    @OneToMany(mappedBy = "account", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @OrderBy("timestamp DESC")
    private List<Transaction> transactions = new ArrayList<>();

    // Default constructor for JPA
    public Account() {
    }

    public Account(String accountNumber, String pin, double initialBalance) {
        this.accountNumber = accountNumber;
        this.pin = pin;
        this.balance = initialBalance;
        this.transactions = new ArrayList<>();
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }

    public String getPin() {
        return pin;
    }

    public void setPin(String pin) {
        this.pin = pin;
    }

    public boolean validatePin(String enteredPin) {
        if (enteredPin == null) {
            return false;
        }
        if (this.pin == null) {
            System.out.println("WARNING: Stored PIN is null!");
            return false;
        }
        boolean matches = this.pin.equals(enteredPin);
        if (!matches) {
            System.out.println("PIN mismatch - Stored: '" + this.pin + "' (length: " + this.pin.length() + 
                             "), Entered: '" + enteredPin + "' (length: " + enteredPin.length() + ")");
        }
        return matches;
    }

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }

    public boolean deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            Transaction transaction = new Transaction("DEPOSIT", amount, balance, this);
            transactions.add(transaction);
            return true;
        }
        return false;
    }

    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            Transaction transaction = new Transaction("WITHDRAW", amount, balance, this);
            transactions.add(transaction);
            return true;
        }
        return false;
    }

    public List<Transaction> getTransactions() {
        return transactions;
    }

    public void setTransactions(List<Transaction> transactions) {
        this.transactions = transactions;
    }
}
