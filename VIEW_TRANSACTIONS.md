# 📊 How to View Deposits and Withdrawals in MySQL Database

## Quick Start

1. **Open MySQL Command Line** or **MySQL Workbench**
2. **Connect** with:
   - Username: `root`
   - Password: `devsingh`
3. **Use the database:**
   ```sql
   USE bank;
   ```

---

## 🔍 View All Transactions

### View All Transactions (Most Recent First)
```sql
SELECT * FROM transactions ORDER BY timestamp DESC;
```

### View Transactions with Formatted Output
```sql
SELECT 
    id AS 'ID',
    account_number AS 'Account',
    type AS 'Type',
    CONCAT('$', FORMAT(amount, 2)) AS 'Amount',
    CONCAT('$', FORMAT(balance_after, 2)) AS 'Balance After',
    timestamp AS 'Date & Time'
FROM transactions 
ORDER BY timestamp DESC;
```

---

## 💰 View Only Deposits

```sql
SELECT 
    id,
    account_number,
    CONCAT('$', FORMAT(amount, 2)) AS amount,
    CONCAT('$', FORMAT(balance_after, 2)) AS balance_after,
    timestamp
FROM transactions 
WHERE type = 'DEPOSIT'
ORDER BY timestamp DESC;
```

---

## 💸 View Only Withdrawals

```sql
SELECT 
    id,
    account_number,
    CONCAT('$', FORMAT(amount, 2)) AS amount,
    CONCAT('$', FORMAT(balance_after, 2)) AS balance_after,
    timestamp
FROM transactions 
WHERE type = 'WITHDRAW'
ORDER BY timestamp DESC;
```

---

## 👤 View Transactions for Specific Account

### For Account 1111
```sql
SELECT 
    id,
    type AS 'Type',
    CONCAT('$', FORMAT(amount, 2)) AS 'Amount',
    CONCAT('$', FORMAT(balance_after, 2)) AS 'Balance After',
    timestamp AS 'Date & Time'
FROM transactions 
WHERE account_number = '1111'
ORDER BY timestamp DESC;
```

### For Account 2222
```sql
SELECT 
    id,
    type AS 'Type',
    CONCAT('$', FORMAT(amount, 2)) AS 'Amount',
    CONCAT('$', FORMAT(balance_after, 2)) AS 'Balance After',
    timestamp AS 'Date & Time'
FROM transactions 
WHERE account_number = '2222'
ORDER BY timestamp DESC;
```

---

## 📈 Statistics & Summary

### Count Total Transactions
```sql
SELECT COUNT(*) AS total_transactions FROM transactions;
```

### Count Deposits vs Withdrawals
```sql
SELECT 
    type,
    COUNT(*) AS count,
    CONCAT('$', FORMAT(SUM(amount), 2)) AS total_amount
FROM transactions
GROUP BY type;
```

### Transaction Summary by Account
```sql
SELECT 
    account_number AS 'Account',
    COUNT(*) AS 'Total Transactions',
    SUM(CASE WHEN type = 'DEPOSIT' THEN amount ELSE 0 END) AS 'Total Deposits',
    SUM(CASE WHEN type = 'WITHDRAW' THEN amount ELSE 0 END) AS 'Total Withdrawals'
FROM transactions
GROUP BY account_number;
```

---

## 🕐 View Recent Transactions

### Last 10 Transactions
```sql
SELECT 
    id,
    account_number AS 'Account',
    type AS 'Type',
    CONCAT('$', FORMAT(amount, 2)) AS 'Amount',
    CONCAT('$', FORMAT(balance_after, 2)) AS 'Balance After',
    timestamp AS 'Date & Time'
FROM transactions 
ORDER BY timestamp DESC 
LIMIT 10;
```

### Transactions from Today
```sql
SELECT 
    id,
    account_number,
    type,
    CONCAT('$', FORMAT(amount, 2)) AS amount,
    timestamp
FROM transactions 
WHERE DATE(timestamp) = CURDATE()
ORDER BY timestamp DESC;
```

---

## 🔗 View Transactions with Account Details (JOIN)

```sql
SELECT 
    t.id,
    t.account_number,
    a.balance AS current_balance,
    t.type,
    CONCAT('$', FORMAT(t.amount, 2)) AS transaction_amount,
    CONCAT('$', FORMAT(t.balance_after, 2)) AS balance_after_transaction,
    t.timestamp
FROM transactions t
JOIN accounts a ON t.account_number = a.account_number
ORDER BY t.timestamp DESC;
```

---

## 📋 Complete Database Overview

### View All Accounts
```sql
SELECT 
    account_number AS 'Account Number',
    pin AS 'PIN',
    CONCAT('$', FORMAT(balance, 2)) AS 'Balance'
FROM accounts;
```

### View All Tables
```sql
SHOW TABLES;
```

---

## 🧪 How to Generate Test Transactions

To see transactions in the database:

1. **Start the backend** (if not running)
2. **Start the frontend** (if not running)
3. **Login** with Account: `1111`, PIN: `1111`
4. **Make a deposit** (e.g., $100)
5. **Make a withdrawal** (e.g., $50)
6. **Check MySQL** - You'll see the transactions!

---

## 💡 Tips

- **Transactions are saved automatically** when you deposit or withdraw through the app
- **Each transaction includes:**
  - Transaction ID (auto-increment)
  - Account number
  - Type (DEPOSIT or WITHDRAW)
  - Amount
  - Balance after transaction
  - Timestamp

- **To see transactions in real-time:**
  - Make a transaction in the app
  - Immediately run the SELECT query in MySQL
  - You'll see the new transaction!

---

## 📝 Example Output

After making some transactions, you might see:

```
+----+---------------+----------+---------+---------------+---------------------+
| id | account_number| type     | amount  | balance_after | timestamp           |
+----+---------------+----------+---------+---------------+---------------------+
|  3 | 1111          | WITHDRAW | 50.00   | 4950.00       | 2025-11-08 16:30:15 |
|  2 | 1111          | DEPOSIT | 100.00  | 5000.00       | 2025-11-08 16:25:10 |
|  1 | 1111          | DEPOSIT | 5000.00 | 5000.00      | 2025-11-08 15:00:00 |
+----+---------------+----------+---------+---------------+---------------------+
```

---

## ✅ Quick Reference

**Most Common Queries:**

```sql
-- View all transactions
SELECT * FROM transactions ORDER BY timestamp DESC;

-- View deposits only
SELECT * FROM transactions WHERE type = 'DEPOSIT' ORDER BY timestamp DESC;

-- View withdrawals only
SELECT * FROM transactions WHERE type = 'WITHDRAW' ORDER BY timestamp DESC;

-- View for account 1111
SELECT * FROM transactions WHERE account_number = '1111' ORDER BY timestamp DESC;
```

---

All transactions are automatically saved to the database when you use the ATM application! 🎉

