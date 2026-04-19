-- ============================================
-- RIGHTLY - DATABASE SETUP INSTRUCTIONS
-- ============================================

-- STEP 1: Create Database
CREATE DATABASE IF NOT EXISTS rightly_db;
USE rightly_db;

-- STEP 2: Create Tables

-- Table: Rights
CREATE TABLE IF NOT EXISTS rights (
  id INT PRIMARY KEY AUTO_INCREMENT,
  situation VARCHAR(100) NOT NULL UNIQUE,
  rights_text TEXT NOT NULL,
  actions TEXT NOT NULL,
  suggestions TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Risk Rules
CREATE TABLE IF NOT EXISTS risk_rules (
  id INT PRIMARY KEY AUTO_INCREMENT,
  scenario VARCHAR(150) NOT NULL UNIQUE,
  risk_level VARCHAR(20) NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Contract Flags
CREATE TABLE IF NOT EXISTS contract_flags (
  id INT PRIMARY KEY AUTO_INCREMENT,
  keyword VARCHAR(100) NOT NULL UNIQUE,
  explanation TEXT NOT NULL,
  severity VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: Penalties
CREATE TABLE IF NOT EXISTS penalties (
  id INT PRIMARY KEY AUTO_INCREMENT,
  violation VARCHAR(100) NOT NULL UNIQUE,
  fine INT NOT NULL,
  repeat_fine INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- STEP 3: Insert Sample Data
-- ============================================

-- Insert Rights Data
INSERT INTO rights VALUES
(1, 'Workplace Discrimination', 
'You have the right to work in an environment free from discrimination based on race, gender, religion, or disability. Your employer cannot treat you unfairly based on these protected characteristics.', 
'Document all incidents with dates and times. Report to HR first. File a complaint with the labor board. Keep copies of all communications.', 
'Consult an employment lawyer. Gather evidence carefully. Know your company policy on anti-discrimination. Consider mediation before litigation.'),

(2, 'Unfair Termination', 
'You cannot be fired without proper cause or notice period as stipulated in labor laws. Your employer must terminate you fairly and provide lawful notice.', 
'Request termination letter in writing. File for unemployment benefits. Consult legal counsel. Preserve all documents related to your employment.', 
'Verify notice period requirements in your contract. Keep all communications. Consider mediation. Review severance package carefully.'),

(3, 'Wage Theft', 
'You have the right to receive full payment for all work performed, including overtime. Your employer cannot withhold wages or pay below minimum wage.', 
'Keep detailed records of hours worked. Request pay stubs. File complaint with labor department. Calculate total amount owed.', 
'Document all work hours. Calculate unpaid wages. Consider joining a class action suit. Report to labor board immediately.'),

(4, 'Tenant Rights', 
'You have the right to safe, habitable housing and protection against unlawful evictions. Landlords must follow legal procedures.', 
'Respond to eviction notice within required timeframe. Request written explanation for eviction. Document habitability issues.', 
'Know local rent control laws. Document habitability issues with photos. Seek legal aid services. Request repair notices.'),

(5, 'Consumer Protection', 
'You have the right to goods/services that are safe, as advertised, and come with proper warranties. Sellers cannot mislead consumers.', 
'Request refund or replacement. File complaint with consumer protection agency. Document the issue with photos and receipts.', 
'Keep receipts and warranties. Report to BBB. Report to regulatory agencies if needed. Keep communication records.'),

(6, 'Privacy Rights', 
'You have the right to privacy and protection of your personal data from unauthorized use. Your data must be handled securely.', 
'Request access to your data held by organizations. File data breach report. Send cease and desist letter. Initiate legal action if needed.', 
'Understand GDPR/local privacy laws. Monitor credit reports. Consider identity theft protection. Review privacy policies.');

-- Insert Risk Rules Data
INSERT INTO risk_rules VALUES
(1, 'Verbal agreement with no documentation', 'High', 
'No written proof exists. Difficult to enforce in court. Recovery may be impossible without documentation. Conflicting memories can lead to disputes.'),

(2, 'Business transaction under 500 with verbal contract', 'Low', 
'Low financial exposure. Reasonable risk for small transactions. Easy to recover through small claims court if needed.'),

(3, 'Large transaction (>10000) with only email agreement', 'Medium', 
'Email is acceptable evidence but lacks formal documentation. Easier to dispute authenticity. Proper contracts recommended.'),

(4, 'Agreement with multiple conflicting clauses', 'High', 
'Ambiguity creates legal uncertainty. Courts interpret against the drafter. Can lead to costly litigation. Re-negotiate recommended.'),

(5, 'Contract missing essential terms', 'High', 
'Incomplete agreements are unenforceable. Missing price, delivery, or payment terms are critical. Contract likely void.'),

(6, 'Partnership agreement without written bylaws', 'High', 
'Major legal exposure. Disputes can destroy the business. Default rules may not reflect partners'' intentions. Legal draft essential.'),

(7, 'Simple rental agreement with all terms clear', 'Low', 
'Low risk if all parties agree in writing. Standard terms reduce complications. Legal clarity protects both parties.'),

(8, 'Employment contract missing termination clause', 'High', 
'Ambiguity about termination can lead to costly disputes. Rights unclear for both employer and employee. Clarify immediately.'),

(9, 'Insurance transaction with proper documentation', 'Low', 
'Well-regulated industry with standard forms. Low risk with proper documentation. Coverage clearly defined.');

-- Insert Contract Flags Data
INSERT INTO contract_flags VALUES
(1, 'non-refundable', 'Once payment is made, you cannot get your money back under any circumstances. Highly restrictive and often unfair. Avoid if possible.', 'High'),

(2, 'no liability', 'The other party cannot be held responsible for damages, even if caused by negligence. Extremely risky clause. Negotiate strongly against this.', 'High'),

(3, 'auto-renewal', 'Service automatically renews after expiration without explicit consent. Often hidden in terms. Watch for recurring charges.', 'High'),

(4, 'unlimited liability', 'One party is exposed to unlimited financial risk. Protect yourself by capping liability amounts. Unacceptable for most contracts.', 'High'),

(5, 'binding arbitration', 'Disputes must go to arbitration instead of court. You lose right to sue. Often favors corporations. Understand implications.', 'Medium'),

(6, 'waiver of rights', 'You agree to give up legal rights like the right to sue or claim damages. Major red flag. Do not accept lightly.', 'High'),

(7, 'indemnification clause', 'You agree to cover the other party''s legal costs and damages. Can be extremely expensive. Limit scope carefully.', 'High'),

(8, 'force majeure', 'Contract becomes void due to unforeseen events (natural disaster, pandemic). Can protect or harm depending on terms. Review carefully.', 'Medium'),

(9, 'termination fee', 'Significant penalty for ending contract early. Some industries use this to lock you in unfairly. Negotiate lower penalties.', 'Medium'),

(10, 'exclusion clause', 'Specific conditions where one party not responsible. Verify these don''t exclude normal negligence. Clarify boundaries.', 'Medium'),

(11, 'change of control clause', 'Contract terms change if company is sold. You may need to renegotiate or exit. Protect your interests.', 'Medium'),

(12, 'non-compete', 'You cannot work for competitors or start similar business for set period. Restricts career flexibility. Negotiate scope.', 'High');

-- Insert Penalties Data
INSERT INTO penalties VALUES
(1, 'Speeding (20-40 km/h over limit)', 5000, 15000, 'Traffic Violation'),
(2, 'Running red light', 7500, 22500, 'Traffic Violation'),
(3, 'Driving without license', 10000, 30000, 'Traffic Violation'),
(4, 'Drunk driving', 15000, 50000, 'Traffic Violation'),
(5, 'Environmental pollution', 25000, 100000, 'Environmental'),
(6, 'Illegal dumping', 20000, 75000, 'Environmental'),
(7, 'Labor law violation (underpayment)', 50000, 200000, 'Employment'),
(8, 'Child labor violation', 100000, 500000, 'Employment'),
(9, 'Product safety violation', 30000, 150000, 'Consumer Protection'),
(10, 'False advertising', 40000, 175000, 'Consumer Protection'),
(11, 'Unauthorized data collection', 50000, 250000, 'Privacy'),
(12, 'Data breach (unprotected info)', 100000, 500000, 'Privacy');

-- ============================================
-- STEP 4: Create Indexes
-- ============================================

CREATE INDEX idx_rights_situation ON rights(situation);
CREATE INDEX idx_risk_rules_scenario ON risk_rules(scenario);
CREATE INDEX idx_contract_flags_keyword ON contract_flags(keyword);
CREATE INDEX idx_penalties_violation ON penalties(violation);

-- ============================================
-- STEP 5: Verify Data
-- ============================================

SELECT 'Rights' as table_name, COUNT(*) as record_count FROM rights
UNION ALL
SELECT 'Risk Rules', COUNT(*) FROM risk_rules
UNION ALL
SELECT 'Contract Flags', COUNT(*) FROM contract_flags
UNION ALL
SELECT 'Penalties', COUNT(*) FROM penalties;