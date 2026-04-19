# 🚀 RIGHTLY - Quick Start Guide

## ⚡ 60-Second Setup

### Step 1: Open MySQL
```bash
mysql -u root -p
```
*(Press Enter if no password)*

### Step 2: Run Setup SQL
```bash
mysql -u root -p < "sql/setup_complete.sql"
```

### Step 3: Install Dependencies
```bash
npm install
```

### Step 4: Start Server
```bash
npm start
```

### Step 5: Open Browser
Navigate to: **http://localhost:3000**

---

## 🎯 What You'll See

### 🏛️ Homepage
- Beautiful hero section introducing the platform
- Feature overview cards
- Call-to-action buttons

### 📖 Module 1: Know Your Rights
- Dropdown to select legal situations
- Detailed rights information
- Actionable recommendations

### 📊 Module 2: Risk Predictor
- Select a business scenario
- Get risk assessment (Low/Medium/High)
- View detailed explanation

### 🔍 Module 3: Contract Scanner
- Paste contract text
- Automatically detects red flags
- Shows severity and explanation

### ✉️ Module 4: Complaint Generator
- Fill professional form
- Generates formatted letter
- Copy to clipboard button

### ⚖️ Module 5: Penalty Estimator
- Select violation type
- View penalty amounts
- See first and repeat offense fines

---

## 🗄️ Database Info

**Database Name:** `rightly_db`

**Tables Created:**
- rights (6 records)
- risk_rules (9 records)
- contract_flags (12 records)
- penalties (12 records)

---

## 📝 Sample Data Included

✅ 6 Legal Situations with rights info
✅ 9 Risk assessment scenarios
✅ 12 Dangerous contract clauses
✅ 12 Violation types with penalties

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| MySQL not found | Install MySQL from mysql.com |
| Port 3000 in use | Change PORT in server.js |
| npm: command not found | Install Node.js |
| Database not found | Run: `mysql -u root -p < sql/setup_complete.sql` |
| "Cannot find module" | Run: `npm install` |

---

## ✨ Features at a Glance

| Module | Purpose | Data Type |
|--------|---------|-----------|
| Know Rights | Legal education | 6 situations |
| Risk Predictor | Assess legal risks | 9 scenarios |
| Contract Scanner | Detect red flags | 12 keywords |
| Complaint Generator | Create letters | Form input |
| Penalty Estimator | Show fines | 12 violations |

---

## 🎨 Design Highlights

✅ Professional color palette (blue, green, red)
✅ Smooth animations and transitions
✅ Responsive mobile design
✅ Card-based layouts
✅ Clear typography
✅ Intuitive navigation
✅ Real SaaS look & feel

---

## 📱 Responsive Breakpoints

- **Desktop:** 1200px+
- **Tablet:** 768px - 1199px
- **Mobile:** < 768px

Works perfectly on all devices!

---

## 🔄 Project Workflow

1. **Frontend** (HTML/CSS/JS) → User Interface
2. **MockDB** (JavaScript objects) → Live data
3. **Backend** (Express.js) → API endpoints (optional)
4. **Database** (MySQL) → Persistent storage

---

## 💭 Next Steps

After setup, you can:
- ✅ Test all 5 modules
- ✅ Add more sample data to MySQL
- ✅ Customize colors in `style.css`
- ✅ Extend functionality in `app.js`
- ✅ Deploy to production

---

## 📞 Need Help?

Check the full README.md for comprehensive documentation!

---

**Ready? Fire it up! 🚀**
```bash
npm start
```