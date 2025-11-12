-- ============================================
-- ATM Database Queries - View All Data
-- ============================================

-- 1. Connect to MySQL first: mysql -u root -p (password: devsingh)

-- 2. Use the bank database
USE bank;

-- ============================================
-- ACCOUNTS
-- ============================================

-- 3. Show all tables
SHOW TABLES;

-- 4. View all accounts
SELECT * FROM accounts;

-- 5. View accounts with formatted balance
SELECT 
    account_number AS 'Account Number',
    pin AS 'PIN',
    CONCAT('$', FORMAT(balance, 2)) AS 'Balance'
FROM accounts;

-- 6. Count total accounts
SELECT COUNT(*) AS total_accounts FROM accounts;

-- ============================================
-- TRANSACTIONS (Deposits & Withdrawals)
-- ============================================

-- 7. View ALL transactions (most recent first)
SELECT * FROM transactions ORDER BY timestamp DESC;

-- 8. View transactions with readable format
SELECT 
    id AS 'ID',
    account_number AS 'Account',
    type AS 'Type',
    CONCAT('$', FORMAT(amount, 2)) AS 'Amount',
    CONCAT('$', FORMAT(balance_after, 2)) AS 'Balance After',
    timestamp AS 'Date & Time'
FROM transactions 
ORDER BY timestamp DESC;

-- 9. View only DEPOSITS
SELECT 
    id,
    account_number,
    CONCAT('$', FORMAT(amount, 2)) AS amount,
    CONCAT('$', FORMAT(balance_after, 2)) AS balance_after,
    timestamp
FROM transactions 
WHERE type = 'DEPOSIT'
ORDER BY timestamp DESC;

-- 10. View only WITHDRAWALS
SELECT 
    id,
    account_number,
    CONCAT('$', FORMAT(amount, 2)) AS amount,
    CONCAT('$', FORMAT(balance_after, 2)) AS balance_after,
    timestamp
FROM transactions 
WHERE type = 'WITHDRAW'
ORDER BY timestamp DESC;

-- 11. View transactions for specific account (e.g., 1111)
SELECT 
    id,
    type AS 'Type',
    CONCAT('$', FORMAT(amount, 2)) AS 'Amount',
    CONCAT('$', FORMAT(balance_after, 2)) AS 'Balance After',
    timestamp AS 'Date & Time'
FROM transactions 
WHERE account_number = '1111'
ORDER BY timestamp DESC;

-- 12. View transactions for account 2222
SELECT 
    id,
    type AS 'Type',
    CONCAT('$', FORMAT(amount, 2)) AS 'Amount',
    CONCAT('$', FORMAT(balance_after, 2)) AS 'Balance After',
    timestamp AS 'Date & Time'
FROM transactions 
WHERE account_number = '2222'
ORDER BY timestamp DESC;

-- 13. Count total transactions
SELECT COUNT(*) AS total_transactions FROM transactions;

-- 14. Count deposits vs withdrawals
SELECT 
    type,
    COUNT(*) AS count,
    CONCAT('$', FORMAT(SUM(amount), 2)) AS total_amount
FROM transactions
GROUP BY type;

-- 15. View transaction summary by account
SELECT 
    account_number AS 'Account',
    COUNT(*) AS 'Total Transactions',
    SUM(CASE WHEN type = 'DEPOSIT' THEN amount ELSE 0 END) AS 'Total Deposits',
    SUM(CASE WHEN type = 'WITHDRAW' THEN amount ELSE 0 END) AS 'Total Withdrawals'
FROM transactions
GROUP BY account_number;

-- 16. View last 10 transactions (most recent)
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

-- 17. View transactions from today
SELECT 
    id,
    account_number,
    type,
    CONCAT('$', FORMAT(amount, 2)) AS amount,
    timestamp
FROM transactions 
WHERE DATE(timestamp) = CURDATE()
ORDER BY timestamp DESC;

-- 18. View transactions with account details (JOIN)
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
