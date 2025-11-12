# 🚀 How to Run the ATM Buddy Console Project

This is a full-stack ATM application with:
- **Backend**: Spring Boot + MySQL (Port 8081)
- **Frontend**: React + TypeScript + Vite (Port 8080)

---

## 📋 Prerequisites

Before starting, make sure you have:

1. ✅ **Java 17 or higher** - [Download Java](https://www.oracle.com/java/technologies/downloads/)
2. ✅ **Maven 3.6+** - Usually comes with Java or [Download Maven](https://maven.apache.org/download.cgi)
3. ✅ **Node.js 18+** - [Download Node.js](https://nodejs.org/)
4. ✅ **MySQL 8.0+** - [Download MySQL](https://dev.mysql.com/downloads/mysql/) or use XAMPP/WAMP
5. ✅ **MySQL is running** - Make sure MySQL service is started

---

## 🗄️ Step 1: Setup MySQL Database

### Option A: Create Database Manually

1. Open MySQL command line or MySQL Workbench
2. Login with your credentials:
   ```sql
   mysql -u root -p
   ```
   Enter password: `devsingh`
3. Create the database:
   ```sql
   CREATE DATABASE IF NOT EXISTS bank;
   ```
4. Verify:
   ```sql
   SHOW DATABASES;
   ```
   You should see `bank` in the list.

### Option B: Let Application Create It

The application will automatically create the `bank` database if it doesn't exist (configured in `application.properties`).

---

## ⚙️ Step 2: Configure Database (If Needed)

If your MySQL credentials are different, edit:
```
backend/src/main/resources/application.properties
```

Update these lines:
```properties
spring.datasource.username=root
spring.datasource.password=devsingh
spring.datasource.url=jdbc:mysql://localhost:3306/bank?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
```

---

## 🔧 Step 3: Start the Backend

You have **3 options** to start the backend:

### Option 1: Use the Batch File (Easiest) ⭐

1. Open File Explorer
2. Navigate to: `C:\Users\devsi\OneDrive\Desktop\atm-buddy-console`
3. **Double-click** `run-backend.bat`
4. Wait for it to start (you'll see "Started AtmBackendApplication")

### Option 2: Use PowerShell Script

1. Open PowerShell
2. Navigate to project root:
   ```powershell
   cd C:\Users\devsi\OneDrive\Desktop\atm-buddy-console
   ```
3. Run:
   ```powershell
   .\run-backend.ps1
   ```

### Option 3: Manual Command

1. Open a terminal/command prompt
2. Navigate to backend folder:
   ```bash
   cd C:\Users\devsi\OneDrive\Desktop\atm-buddy-console\backend
   ```
3. Run:
   ```bash
   mvn spring-boot:run
   ```

### ✅ Verify Backend is Running

1. Open your browser
2. Go to: `http://localhost:8081/api/atm/health`
3. You should see: `{"status":"UP","message":"Backend is running",...}`

**Keep this terminal open!** Don't close it while using the app.

---

## 🎨 Step 4: Start the Frontend

1. **Open a NEW terminal/command prompt** (keep backend running)
2. Navigate to project root:
   ```bash
   cd C:\Users\devsi\OneDrive\Desktop\atm-buddy-console
   ```
3. Install dependencies (first time only):
   ```bash
   npm install
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```

### ✅ Verify Frontend is Running

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:8080/
  ➜  Network: use --host to expose
```

**Keep this terminal open too!**

---

## 🌐 Step 5: Access the Application

1. Open your browser
2. Go to: **http://localhost:8080**
3. You should see the login page

### Demo Accounts

- **Account 1:**
  - Account Number: `1111`
  - PIN: `1111`
  - Balance: $5000.00

- **Account 2:**
  - Account Number: `2222`
  - PIN: `2222`
  - Balance: $3000.00

---

## 📊 Project Structure

```
atm-buddy-console/
├── backend/              # Spring Boot Backend
│   ├── src/
│   ├── pom.xml
│   └── run-backend.bat   # Easy way to start backend
├── src/                  # React Frontend
├── package.json
├── run-backend.bat       # Helper script
└── run-backend.ps1       # Helper script
```

---

## 🛑 How to Stop the Application

### Stop Backend:
- In the backend terminal, press `Ctrl + C`

### Stop Frontend:
- In the frontend terminal, press `Ctrl + C`

---

## 🔍 Troubleshooting

### Backend won't start

**Error: "No plugin found for prefix 'spring-boot'"**
- ❌ You're in the wrong directory
- ✅ Make sure you're in the `backend` folder

**Error: "Access denied for user 'root'"**
- Check MySQL username/password in `application.properties

**Error: "Connection refused"**
- Make sure MySQL service is running
- Check if MySQL is on port 3306

### Frontend won't start

**Error: "Cannot find module"**
- Run `npm install` first

**Error: "Port 8080 already in use"**
- Close other applications using port 8080
- Or change port in `vite.config.ts`

### Can't login

**Error: "Failed to fetch"**
- Backend is not running
- Make sure backend is on `http://localhost:8081`

**Error: "Invalid Account Number or PIN"**
- Make sure backend started successfully
- Check backend console for account initialization messages
- Try: Account `1111`, PIN `1111`

---

## 📝 Quick Start Summary

```bash
# Terminal 1 - Backend
cd C:\Users\devsi\OneDrive\Desktop\atm-buddy-console\backend
mvn spring-boot:run

# Terminal 2 - Frontend (wait for backend to start first)
cd C:\Users\devsi\OneDrive\Desktop\atm-buddy-console
npm install  # First time only
npm run dev

# Then open browser to: http://localhost:8080
```

---

## ✅ Success Checklist

- [ ] MySQL is running
- [ ] `bank` database exists
- [ ] Backend is running on port 8081
- [ ] Frontend is running on port 8080
- [ ] Can access `http://localhost:8080`
- [ ] Can login with Account `1111`, PIN `1111`

---

## 🎉 You're All Set!

Once both servers are running:
- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:8081/api/atm

Enjoy your ATM application! 🏦

