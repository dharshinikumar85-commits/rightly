# Rightly - Legal Awareness & Assistance System

## 🏛️ Project Overview

**Rightly** is a modern, professional legal-tech platform designed to empower citizens with legal knowledge and assistance tools. It combines an intuitive frontend interface with a structured backend database to provide comprehensive legal guidance.

### Key Features:
- **Know Your Rights** - Understand your legal rights in different situations
- **Legal Risk Predictor** - Assess risks in various scenarios
- **Contract Red Flag Detector** - Scan contracts for potentially harmful clauses
- **Complaint Generator** - Create professional complaint letters
- **Penalty Estimator** - Know potential legal penalties

---

## 📁 Project Structure

```
rightly-legal-system/
├── public/                    # Frontend files
│   ├── index.html            # Main HTML file
│   ├── css/
│   │   └── style.css         # Complete styling
│   └── js/
│       └── app.js            # JavaScript logic & data
├── sql/                      # Database files
│   ├── database.sql          # Initial schema
│   └── setup_complete.sql    # Complete setup with data
├── server.js                 # Express.js backend
├── package.json              # npm dependencies
└── README.md                 # This file
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **MySQL** (v5.7 or higher)
- **npm** (comes with Node.js)

### Installation Steps

#### 1. **Clone or Download the Project**
```bash
cd "d:\L&T\mini project"
```

#### 2. **Install Dependencies**
```bash
npm install
```

#### 3. **Setup MySQL Database**

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p < sql/setup_complete.sql
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Open a new SQL script
3. Copy contents from `sql/setup_complete.sql`
4. Execute the script

**Option C: Using phpMyAdmin**
1. Open phpMyAdmin in your browser
2. Go to the "SQL" tab
3. Paste contents from `sql/setup_complete.sql`
4. Click "Go"

#### 4. **Verify Database Setup**
```bash
mysql -u root -p rightly_db
-- Run this query:
SELECT COUNT(*) FROM rights;
SELECT COUNT(*) FROM risk_rules;
SELECT COUNT(*) FROM contract_flags;
SELECT COUNT(*) FROM penalties;
```

#### 5. **Update Database Connection (if needed)**
Edit `server.js` line 17-24:
```javascript
const pool = mysql.createPool({
    host: 'localhost',      // Your MySQL host
    user: 'root',           // Your MySQL username
    password: '',           // Your MySQL password (if any)
    database: 'rightly_db',
    // ... rest of config
});
```

#### 6. **Start the Server**
```bash
npm start
```

You should see:
```
╔════════════════════════════════════════════╗
║   RIGHTLY - Legal Assistance System        ║
║   Server Running on http://localhost:3000  ║
║   Database: rightly_db                     ║
╚════════════════════════════════════════════╝
```

#### 7. **Access the Application**
Open your browser and navigate to: **http://localhost:3000**

---

## 📚 Module Documentation

### 1. **Know Your Rights**
Displays comprehensive legal information about various situations:
- Situation selector with 6 real-world scenarios
- Detailed rights explanation
- Recommended actions
- Quick tips and suggestions

**Data Source:** `rights` table

**Sample Situations:**
- Workplace Discrimination
- Unfair Termination
- Wage Theft
- Tenant Rights
- Consumer Protection
- Privacy Rights

---

### 2. **Legal Risk Predictor**
Assesses legal risks based on scenarios:
- 9 real-world contract and business scenarios
- Risk levels: Low (Green), Medium (Orange), High (Red)
- Detailed explanation for each risk
- Visual indicator system

**Data Source:** `risk_rules` table

**Risk Categories:**
- Low Risk: Safe agreements with minimal exposure
- Medium Risk: Some ambiguity, manageable with precautions
- High Risk: Significant legal exposure, seek counsel

---

### 3. **Contract Red Flag Detector**
Analyzes contract text for potentially harmful clauses:
- 12 common dangerous keywords detected
- Severity levels (High/Medium)
- Detailed explanations for each flag
- Real-time scanning

**Keywords Detected:**
- non-refundable, no liability, auto-renewal
- unlimited liability, binding arbitration
- waiver of rights, indemnification
- force majeure, termination fee
- exclusion clause, non-compete
- change of control clause

**Data Source:** `contract_flags` table

---

### 4. **Complaint Generator**
Creates professional complaint letters:
- Form-based input (name, email, phone, etc.)
- Professionally formatted letter
- Date-stamped with location
- Copy-to-clipboard functionality

**Output Format:**
- Professional letter format
- Formal greeting
- Complaint summary
- Structured content
- Signature section

---

### 5. **Penalty Estimator**
Displays penalties for various violations:
- 12 violation types across 4 categories
- First offense and repeat offense penalties
- Category-based organization
- Disclaimer included

**Violation Categories:**
- Traffic Violations (4 types)
- Environmental (2 types)
- Employment (2 types)
- Consumer Protection (2 types)
- Privacy (2 types)

**Penalties shown in:**
- Indian Rupees (₹)
- First and repeat offense amounts

---

## 🗄️ Database Schema

### Table: `rights`
```sql
id (INT) - Primary Key
situation (VARCHAR) - Situation name
rights_text (TEXT) - User's rights
actions (TEXT) - Recommended actions
suggestions (TEXT) - Additional tips
created_at (TIMESTAMP) - Record creation time
```

### Table: `risk_rules`
```sql
id (INT) - Primary Key
scenario (VARCHAR) - Risk scenario
risk_level (VARCHAR) - 'Low', 'Medium', 'High'
reason (TEXT) - Explanation of risk
created_at (TIMESTAMP) - Record creation time
```

### Table: `contract_flags`
```sql
id (INT) - Primary Key
keyword (VARCHAR) - Dangerous keyword
explanation (TEXT) - Why it's risky
severity (VARCHAR) - 'High', 'Medium'
created_at (TIMESTAMP) - Record creation time
```

### Table: `penalties`
```sql
id (INT) - Primary Key
violation (VARCHAR) - Violation type
fine (INT) - First offense penalty
repeat_fine (INT) - Repeat offense penalty
category (VARCHAR) - Violation category
created_at (TIMESTAMP) - Record creation time
```

---

## 🎨 Design Features

### Color Scheme
- **Primary:** Deep Blue (#1e3a5f)
- **Secondary:** Bright Blue (#2563eb)
- **Accent:** Green (#10b981)
- **Danger:** Red (#ef4444)
- **Warning:** Orange (#f97316)

### UI Components
- Smooth card layouts with subtle shadows
- Responsive grid system
- Interactive form elements
- Professional typography
- Consistent spacing and alignment

### Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop experience
- Hamburger menu for mobile

---

## 🔌 API Endpoints

If extending with backend APIs:

```
GET  /api/rights           - Get all rights
GET  /api/rights/:id       - Get specific right
GET  /api/risk-rules       - Get all risk rules
GET  /api/risk-rules/:id   - Get specific rule
GET  /api/contract-flags   - Get all contract flags
GET  /api/penalties        - Get all penalties
GET  /api/penalties/:id    - Get specific penalty
GET  /api/health           - Server health check
```

---

## 💾 Database Backup

### Backup Database
```bash
mysqldump -u root -p rightly_db > backup.sql
```

### Restore Database
```bash
mysql -u root -p rightly_db < backup.sql
```

---

## 🐛 Troubleshooting

### **Issue: "Cannot find module 'express'"**
**Solution:** Run `npm install` in project root

### **Issue: "Error: connect ECONNREFUSED"**
**Solution:** Ensure MySQL is running:
```bash
# Windows
net start MySQL80

# macOS
brew services start mysql

# Linux
sudo service mysql start
```

### **Issue: "Database rightly_db does not exist"**
**Solution:** Run the SQL setup script:
```bash
mysql -u root -p < sql/setup_complete.sql
```

### **Issue: Port 3000 already in use**
**Solution:** Change port in `server.js` or kill process using port 3000

### **Issue: CORS errors when using backend APIs**
**Solution:** Add CORS middleware to `server.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

---

## 🔐 Security Notes

- This is an educational project. For production:
  - Add input validation and sanitization
  - Implement user authentication
  - Use environment variables for sensitive data
  - Add rate limiting
  - Implement HTTPS
  - Add proper error handling
  - Use prepared statements (already implemented)

---

## 📝 Sample Data

The system comes preloaded with:
- **6 real-world legal situations** with comprehensive rights information
- **9 risk assessment scenarios** across business and contracts
- **12 dangerous contract clauses** commonly seen in legal documents
- **12 violation types** with realistic penalty amounts

---

## 🚀 Deployment

### For Production:
1. Use environment variables (create `.env` file)
2. Set up HTTPS with SSL certificate
3. Use production-grade database hosting
4. Enable proper authentication
5. Set up backup and recovery procedures
6. Monitor server performance
7. Implement rate limiting
8. Add comprehensive logging

### Deploy on Heroku:
```bash
heroku create rightly-legal
git push heroku main
heroku config:set DATABASE_URL=<your_mysql_url>
```

---

## 📞 Support & Contact

- **Email:** info@rightly.legal
- **Phone:** +91 (0) 124-1234567

---

## ⚖️ Legal Disclaimer

**IMPORTANT:** This platform is for informational purposes only. It is NOT a substitute for professional legal advice. Always consult with a qualified attorney for:
- Legal disputes
- Contract review
- Business decisions
- Personal legal matters

The information provided here is general in nature and may not apply to your specific situation.

---

## 📄 License

This project is educational and created for learning purposes.

---

## ✅ Verification Checklist

- [ ] Node.js and npm installed
- [ ] MySQL server running
- [ ] Database created with all tables
- [ ] Dependencies installed (`npm install`)
- [ ] Database connection configured in `server.js`
- [ ] Server starts without errors (`npm start`)
- [ ] Website loads at `http://localhost:3000`
- [ ] All 5 modules are functional
- [ ] Responsive design works on mobile/tablet
- [ ] Database queries return data correctly

---

## 🎓 Learning Resources

Explore these files to understand the architecture:
1. **Frontend:** `public/index.html` - HTML structure
2. **Styling:** `public/css/style.css` - Complete CSS design
3. **Logic:** `public/js/app.js` - JavaScript functionality
4. **Backend:** `server.js` - Express.js implementation
5. **Database:** `sql/setup_complete.sql` - Database schema

---

**Last Updated:** April 2026
**Version:** 1.0.0
**Status:** Production Ready ✅