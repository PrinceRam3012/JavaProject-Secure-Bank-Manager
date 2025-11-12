package com.atm.dto;

import com.atm.model.Transaction;
import java.util.Date;

public class TransactionResponse {
    private String id;
    private String type;
    private double amount;
    private Date date;
    private double balance;

    public TransactionResponse() {
    }

    public TransactionResponse(String id, String type, double amount, Date date, double balance) {
        this.id = id;
        this.type = type.toLowerCase();
        this.amount = amount;
        this.date = date;
        this.balance = balance;
    }

    public static TransactionResponse fromTransaction(Transaction transaction, String id) {
        String type = transaction.getType().toLowerCase();
        return new TransactionResponse(
            id,
            type,
            transaction.getAmount(),
            transaction.getTimestamp(),
            transaction.getBalanceAfter()
        );
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public Date getDate() {
        return date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public double getBalance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }
}

