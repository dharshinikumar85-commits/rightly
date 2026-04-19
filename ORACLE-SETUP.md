# 🔧 ORACLE SETUP GUIDE - For SQL Plus Users

## ✅ You Have Oracle! Great!

Since you only have SQL Plus available, here's how to set up RIGHTLY with **Oracle Database**.

---

## 📋 PREREQUISITES

✅ Oracle Database installed (you have this!)
✅ SQL Plus command-line tool (you have this!)
✅ Node.js installed
✅ npm installed

---

## 🚀 SETUP STEPS

### Step 1: Create Oracle User (DBA Only)

Open **Command Prompt** and connect as system:

```bash
sqlplus system/your_password@ORCL
```

Run these commands:

```sql
CREATE USER rightly IDENTIFIED BY rightly123;
GRANT CONNECT, RESOURCE TO rightly;
GRANT UNLIMITED TABLESPACE TO rightly;
EXIT;
```

### Step 2: Create Tables & Insert Data

Connect as the new user:

```bash
sqlplus rightly/rightly123@ORCL
```

Copy the entire content from: `sql/oracle_setup.sql`

Paste it into SQL Plus and press Enter.

Verify tables were created:

```sql
SELECT COUNT(*) FROM user_tables;
```

You should see 4 tables.

### Step 3: Install Oracle Instant Client

**Why needed?** The `oracledb` Node.js module requires Oracle client libraries to connect to the database.

**Download:** https://www.oracle.com/database/technologies/instant-client/winx64-64-downloads.html

- Download: **Instant Client Basic Package (64-bit)** (choose latest version, e.g., 21.3)
- Extract the ZIP file to a folder like: `C:\oracle\instantclient_21_3`

**Add to Windows PATH:**

1. Right-click "This PC" → Properties → Advanced system settings
2. Click "Environment Variables"
3. Under "System Variables", find "Path", click Edit
4. Add new entry: `C:\oracle\instantclient_21_3`
5. Click OK, then restart your computer or VS Code

**Verify:** Open Command Prompt, type `oci.dll` should find the file.

**Also install:** If not present, download Microsoft Visual C++ Redistributable from Microsoft website.

### Step 4: Update Node Packages

Add Oracle driver to package.json:

```bash
npm install oracledb
```

### Step 5: Update Server Configuration

Edit `server-oracle.js` and update these lines if needed:

```javascript
user: 'rightly',              // Your Oracle user
password: 'rightly123',       // Your Oracle password
connectString: 'localhost:1521/ORCL',  // Your connection string
```

If you want to use a specific Oracle client folder, set ORACLE_CLIENT_PATH instead of hard-coding `libDir`.

Example in PowerShell:

```powershell
setx ORACLE_CLIENT_PATH "C:\app\ASUS\product\23ai\dbhomeFree\bin"
```

Then restart your terminal and VS Code.

### Step 6: Update package.json Scripts

Edit `package.json` line 7:

```json
"scripts": {
    "start": "node server-oracle.js"
}
```

### Step 7: Start Server

```bash
npm start
```

### Step 8: Open Browser

Navigate to: **http://localhost:3000**

---

## 🗄️ Oracle Connection String Format

```
hostname:port/database_name
localhost:1521/ORCL    ← Most common
```

**Find your connection string:**

In SQL Plus, run:
```sql
SELECT GLOBAL_NAME FROM GLOBAL_NAME;
SHOW PARAMETERS db_name;
```

---

## 📍 Oracle Client Path

You need to find your Oracle Instant Client path:

Common locations:
- `C:\Oracle\instantclient_21_11`
- `C:\Program Files\Oracle\instantclient_21_11`
- `C:\oracledb\instantclient_21_11`

Or set environment variable:
```
ORACLE_HOME = your_oracle_installation_path
```

---

## ✅ VERIFY SETUP

### Check Database Connection

```bash
sqlplus rightly/rightly123@ORCL

SELECT COUNT(*) FROM rights;         -- Should show 6
SELECT COUNT(*) FROM risk_rules;     -- Should show 9
SELECT COUNT(*) FROM contract_flags; -- Should show 12
SELECT COUNT(*) FROM penalties;      -- Should show 12
EXIT;
```

### Check Node Connection

Go to: **http://localhost:3000/api/health**

You should see:
```json
{
  "status": "healthy",
  "database": "Oracle Connected",
  "rights_count": 6
}
```

---

## 🎯 Differences from MySQL Version

| Feature | MySQL | Oracle |
|---------|-------|--------|
| Server File | server.js | server-oracle.js |
| Setup SQL | sql/setup_complete.sql | sql/oracle_setup.sql |
| Driver Package | mysql2 | oracledb |
| Port | 3306 | 1521 |
| User Creation | N/A (auto) | CREATE USER (manual) |
| Connection Pool | mysql.createPool | oracledb.createPool |

---

## 🆘 TROUBLESHOOTING

### Error: "ORA-12514: TNS:listener does not currently know of service requested"

**Solution:** 
- Verify Oracle listener is running
- Check your connection string
- Verify database name is correct

**Check status:**
```bash
lsnrctl status
```

**Start listener if needed:**
```bash
lsnrctl start
```

### Error: "ORA-01017: invalid username/password"

**Solution:**
- Verify username and password are correct
- Make sure user was created successfully
- Try connecting directly in SQL Plus first

### Error: "Cannot find oracledb module"

**Solution:**
```bash
npm install oracledb --save
```

### Error: "Cannot load Oracle client libraries"

**Solution:**
- Set ORACLE_HOME environment variable
- Set ORACLE_CLIENT_PATH in server-oracle.js
- Or install Oracle Instant Client

---

## 🔄 WORKFLOW

```
SQL Plus
  ↓
Run oracle_setup.sql
  ↓
Create tables & data
  ↓
Node.js
  ↓
Start server-oracle.js
  ↓
Browser
  ↓
http://localhost:3000
  ↓
Web Application!
```

---

## 📝 SQL PLUS QUICK REFERENCE

### Connect to Oracle
```sql
sqlplus rightly/rightly123@ORCL
```

### Run SQL Script
```sql
@/path/to/oracle_setup.sql
```

### View Tables
```sql
SELECT * FROM user_tables;
```

### View Records
```sql
SELECT * FROM rights;
SELECT * FROM risk_rules;
SELECT * FROM contract_flags;
SELECT * FROM penalties;
```

### Exit SQL Plus
```sql
EXIT;
```

---

## 🎯 FRONTEND (Same as Before!)

**Good news:** The frontend doesn't change!

- Same HTML file
- Same CSS styling
- Same JavaScript logic

Only backend changes:
- Different database (Oracle instead of MySQL)
- Different driver (oracledb instead of mysql2)
- Different server file

---

## 📚 USEFUL ORACLE COMMANDS

### Check User Privileges
```sql
SELECT * FROM user_sys_privs;
```

### Check Tables in Your Schema
```sql
DESC rights;
DESC risk_rules;
DESC contract_flags;
DESC penalties;
```

### Count Records
```sql
SELECT 'Rights' as table_name, COUNT(*) FROM rights
UNION ALL
SELECT 'Risk Rules', COUNT(*) FROM risk_rules
UNION ALL
SELECT 'Contract Flags', COUNT(*) FROM contract_flags
UNION ALL
SELECT 'Penalties', COUNT(*) FROM penalties;
```

### Export Data
```sql
SPOOL backup.sql;
SELECT * FROM rights;
SPOOL OFF;
```

---

## ✨ NEXT STEPS

1. ✅ Create Oracle user
2. ✅ Run oracle_setup.sql
3. ✅ Install oracledb package
4. ✅ Update server-oracle.js config
5. ✅ Update package.json scripts
6. ✅ Start server: `npm start`
7. ✅ Open: http://localhost:3000
8. ✅ Enjoy your application!

---

## 📞 NEED HELP?

### Can't connect to Oracle?
- Verify listener is running: `lsnrctl status`
- Check connection string
- Test in SQL Plus first

### Tables not created?
- Run oracle_setup.sql again
- Verify in SQL Plus: `SELECT * FROM user_tables;`
- Check for errors in script output

### Node won't start?
- Check oracledb is installed: `npm list oracledb`
- Verify server-oracle.js config
- Check Oracle client path

---

## 🎉 Done!

You now have RIGHTLY running with **Oracle Database**!

Go to: **http://localhost:3000**

and explore your legal assistance platform! 🚀

---

**Version:** 1.0.0 Oracle Edition
**Updated:** April 2026