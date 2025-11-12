# MySQL Database Setup Guide

## Prerequisites

1. **Install MySQL**
   - Download and install MySQL from: https://dev.mysql.com/downloads/mysql/
   - Or use MySQL via XAMPP/WAMP if you have it installed
   - Make sure MySQL service is running

2. **Verify MySQL Installation**
   ```bash
   mysql --version
   ```

## Database Configuration

The application is configured to automatically create the database if it doesn't exist.

### Default Configuration (in `application.properties`)

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/atm_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=
```

### If Your MySQL Has a Password

If your MySQL root user has a password, update `application.properties`:

```properties
spring.datasource.password=your_password_here
```

### If MySQL is on a Different Port

If MySQL is running on a different port (not 3306), update the URL:

```properties
spring.datasource.url=jdbc:mysql://localhost:YOUR_PORT/atm_db?createDatabaseIfNotExist=true
```

## Database Schema

The application will automatically create the following tables:

### `accounts` Table
- `account_number` (VARCHAR, PRIMARY KEY) - Unique account identifier
- `pin` (VARCHAR) - Account PIN
- `balance` (DOUBLE) - Current account balance

### `transactions` Table
- `id` (BIGINT, PRIMARY KEY, AUTO_INCREMENT) - Transaction ID
- `type` (VARCHAR) - Transaction type (DEPOSIT/WITHDRAW)
- `amount` (DOUBLE) - Transaction amount
- `balance_after` (DOUBLE) - Balance after transaction
- `timestamp` (DATETIME) - Transaction timestamp
- `account_number` (VARCHAR, FOREIGN KEY) - Reference to accounts table

## Initial Data

The application automatically creates demo accounts on startup:

- **Account 1:**
  - Account Number: `1111`
  - PIN: `1111`
  - Initial Balance: $5000.00

- **Account 2:**
  - Account Number: `2222`
  - PIN: `2222`
  - Initial Balance: $3000.00

## Manual Database Setup (Optional)

If you want to set up the database manually:

1. **Connect to MySQL:**
   ```bash
   mysql -u root -p
   ```

2. **Create Database:**
   ```sql
   CREATE DATABASE IF NOT EXISTS atm_db;
   USE atm_db;
   ```

3. **The application will create tables automatically** when you run it.

## Troubleshooting

### Connection Refused Error

- Make sure MySQL service is running
- Check if MySQL is running on port 3306:
  ```bash
  netstat -an | findstr 3306  # Windows
  netstat -an | grep 3306     # Linux/Mac
  ```

### Access Denied Error

- Check your MySQL username and password in `application.properties`
- Verify the user has permission to create databases

### Database Already Exists

- The application will use the existing database
- Tables will be updated automatically (due to `spring.jpa.hibernate.ddl-auto=update`)

## Benefits of Database Storage

✅ **Persistence** - Data survives application restarts  
✅ **Concurrency** - Multiple users can access simultaneously  
✅ **Scalability** - Can handle millions of accounts  
✅ **Transaction History** - All transactions are permanently stored  
✅ **Data Integrity** - Database enforces constraints  
✅ **Backup & Recovery** - Can backup and restore data  
✅ **Querying** - Easy to search and filter data using SQL  

