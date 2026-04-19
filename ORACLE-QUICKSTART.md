# ⚡ ORACLE QUICK START (10 Minutes)

## If You Have Oracle SQL Plus

You only need **6 simple steps**!

---

## 🎯 STEP 1: Create User (SQL Plus)

Open Command Prompt:

```bash
sqlplus system/your_password@ORCL
```

Copy-paste these commands:

```sql
CREATE USER rightly IDENTIFIED BY rightly123;
GRANT CONNECT, RESOURCE TO rightly;
GRANT UNLIMITED TABLESPACE TO rightly;
EXIT;
```

---

## 📊 STEP 2: Create Tables (SQL Plus)

```bash
sqlplus rightly/rightly123@ORCL
```

**Copy entire content** from: `sql/oracle_setup.sql`

**Paste into SQL Plus** → Press Enter

**Verify:** Type `SELECT COUNT(*) FROM user_tables;` → Should show 4

---

## 🔧 STEP 3: Install Oracle Instant Client (or use existing Oracle home)

**Why needed?** The `oracledb` Node.js module requires Oracle client libraries.

If you already have Oracle Database installed, use your Oracle home `bin` folder instead of downloading Instant Client.

**Option A: Use existing Oracle home**

Set an environment variable in PowerShell or Command Prompt:

```powershell
setx ORACLE_CLIENT_PATH "C:\app\ASUS\product\23ai\dbhomeFree\bin"
```

Then restart your terminal.

**Option B: Download Instant Client**

Download: https://www.oracle.com/database/technologies/instant-client/winx64-64-downloads.html

- Choose: **Instant Client Basic Package (64-bit)**
- Extract ZIP to: `C:\oracle\instantclient_21_3` (or similar)

**Add to PATH:**

1. Search "Environment Variables" in Windows
2. Edit "Path" in System Variables
3. Add: `C:\oracle\instantclient_21_3`
4. Restart VS Code / Terminal

**Also install:** Microsoft Visual C++ Redistributable (if needed)

---

## 📦 STEP 4: Install Oracle Driver

```bash
npm install oracledb
```

---

## ⚙️ STEP 5: Configure Server

Edit: `server-oracle.js` (lines 12-16)

Update your Oracle connection details:

```javascript
user: 'rightly',
password: 'rightly123',
connectString: 'localhost:1521/ORCL'
```

---

## 🚀 STEP 6: Start Server

```bash
cd "d:\L&T\mini project"
npm run start-oracle
```

Open browser: **http://localhost:3000**

---

## ✅ DONE!

Your application is running with **Oracle Database**!

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| ORA-01017 | Wrong password. Create user again. |
| Can't connect | Start listener: `lsnrctl start` |
| Tables not created | Run oracle_setup.sql again |
| oracledb not found | Run: `npm install oracledb` |
| DPI-1047 Oracle Client | Install Instant Client + add to PATH |

---

## 📞 Full Help?

Read: **ORACLE-SETUP.md** (comprehensive guide)