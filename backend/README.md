# ATM Backend - Spring Boot REST API

This is the Java Spring Boot backend for the ATM Buddy Console application.

## Features

- ✅ **Authentication** - Login with account number and PIN
- ✅ **Check Balance** - Get current account balance
- ✅ **Deposit Money** - Add money to account (with validation)
- ✅ **Withdraw Money** - Withdraw money from account (with balance validation)
- ✅ **View Mini Statement** - Get last 5 transactions
- ✅ **Session Management** - Track active user sessions

## Tech Stack

- Java 17
- Spring Boot 3.2.0
- Maven
- Spring Web (REST API)
- Spring Validation

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0 or higher (see [DATABASE_SETUP.md](./DATABASE_SETUP.md) for setup instructions)

## How to Run

1. **Ensure MySQL is running** (see [DATABASE_SETUP.md](./DATABASE_SETUP.md))

2. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

3. **Build the project:**
   ```bash
   mvn clean install
   ```

4. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

   Or if you have the JAR file:
   ```bash
   java -jar target/atm-backend-1.0.0.jar
   ```

5. **The backend will start on:** `http://localhost:8081`
   - The database `atm_db` will be created automatically if it doesn't exist
   - Demo accounts will be initialized on first run

## API Endpoints

### Base URL: `http://localhost:8081/api/atm`

#### 1. Login
- **POST** `/login`
- **Request Body:**
  ```json
  {
    "accountNumber": "1111",
    "pin": "1111"
  }
  ```
- **Response:** User information with account details

#### 2. Get Balance
- **GET** `/balance/{accountNumber}`
- **Response:** Current account balance

#### 3. Deposit
- **POST** `/deposit/{accountNumber}`
- **Request Body:**
  ```json
  {
    "amount": 100.00
  }
  ```
- **Response:** Success message and updated balance

#### 4. Withdraw
- **POST** `/withdraw/{accountNumber}`
- **Request Body:**
  ```json
  {
    "amount": 50.00
  }
  ```
- **Response:** Success message and updated balance

#### 5. Get Transactions (Mini Statement)
- **GET** `/transactions/{accountNumber}`
- **Response:** Last 5 transactions (most recent first)

#### 6. Logout
- **POST** `/logout/{accountNumber}`
- **Response:** Logout confirmation

## Demo Accounts

For testing purposes:
- **Account 1:**
  - Account Number: `1111`
  - PIN: `1111`
  - Initial Balance: $5000.00
- **Account 2:**
  - Account Number: `2222`
  - PIN: `2222`
  - Initial Balance: $3000.00

## Project Structure

```
backend/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/
│       │       └── atm/
│       │           ├── AtmBackendApplication.java    # Main application class
│       │           ├── config/
│       │           │   ├── CorsConfig.java          # CORS configuration
│       │           │   └── DataInitializer.java     # Database initialization
│       │           ├── controller/
│       │           │   └── AtmController.java       # REST API endpoints
│       │           ├── dto/
│       │           │   ├── AmountRequest.java       # Request DTOs
│       │           │   ├── LoginRequest.java
│       │           │   ├── TransactionResponse.java
│       │           │   └── UserResponse.java
│       │           ├── model/
│       │           │   ├── Account.java             # Account JPA entity
│       │           │   └── Transaction.java         # Transaction JPA entity
│       │           ├── repository/
│       │           │   ├── AccountRepository.java    # Account data access
│       │           │   └── TransactionRepository.java # Transaction data access
│       │           └── service/
│       │               └── AtmService.java          # Business logic
│       └── resources/
│           └── application.properties               # Application configuration
└── pom.xml                                          # Maven dependencies
```

## Database Setup

**⚠️ IMPORTANT:** Before running the application, make sure MySQL is installed and running.

See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for detailed database setup instructions.

### Quick Setup

1. Install MySQL (if not already installed)
2. Start MySQL service
3. Update `application.properties` if your MySQL has a password:
   ```properties
   spring.datasource.password=your_password
   ```
4. The application will automatically create the database and tables on first run

## Notes

- ✅ **Database Storage** - All accounts and transactions are stored in MySQL
- ✅ **Persistence** - Data survives application restarts
- ✅ **Concurrency** - Multiple users can access simultaneously
- ✅ **Transaction History** - All transactions are permanently stored
- ✅ **Scalability** - Can handle millions of accounts
- Sessions are stored in memory for quick access (account data is in DB)
- CORS is configured to allow requests from `http://localhost:8080` (frontend)

## Development

To run in development mode with hot reload:
```bash
mvn spring-boot:run
```

Spring Boot DevTools is included for automatic restart on code changes.



