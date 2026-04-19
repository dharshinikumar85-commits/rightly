-- Rightly - Legal Awareness & Assistance System
-- Database Schema and Sample Data

-- Create Database
CREATE DATABASE IF NOT EXISTS rightly_db;
USE rightly_db;

-- ====================================
-- TABLE 1: Rights
-- ====================================
CREATE TABLE IF NOT EXISTS rights (
  id INT PRIMARY KEY AUTO_INCREMENT,
  situation VARCHAR(100) NOT NULL UNIQUE,
  rights_text TEXT NOT NULL,
  actions TEXT NOT NULL,
  suggestions TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO rights VALUES
(1, 'Workplace Discrimination', 'You have the right to work in an environment free from discrimination based on race, gender, religion, or disability.', 'Document all incidents with dates and times. Report to HR first. File a complaint with the labor board.', 'Consult an employment lawyer. Gather evidence carefully. Know your company policy on anti-discrimination.'),
(2, 'Unfair Termination', 'You cannot be fired without proper cause or notice period as stipulated in labor laws.', 'Request termination letter in writing. File for unemployment benefits. Consult legal counsel.', 'Verify notice period requirements in your contract. Keep all communications. Consider mediation.'),
(3, 'Wage Theft', 'You have the right to receive full payment for all work performed, including overtime.', 'Keep detailed records of hours worked. Request pay stubs. File complaint with labor department.', 'Document all work hours. Calculate unpaid wages. Consider joining a class action suit.'),
(4, 'Tenant Rights', 'You have the right to safe, habitable housing and protection against unlawful evictions.', 'Respond to eviction notice within required timeframe. Request written explanation for eviction.', 'Know local rent control laws. Document habitability issues with photos. Seek legal aid services.'),
(5, 'Consumer Protection', 'You have the right to sell goods/services that are safe, as advertised, and come with proper warranties.', 'Request refund or replacement. File complaint with consumer protection agency. Document the issue.', 'Keep receipts and warranties. Report to BBB. Report to regulatory agencies if needed.'),
(6, 'Privacy Rights', 'You have the right to privacy and protection of your personal data from unauthorized use.', 'Request access to your data held by organizations. File data breach report. Send cease and desist letter.', 'Understand GDPR/local privacy laws. Monitor credit reports. Consider identity theft protection.');

-- ====================================
-- TABLE 2: Risk Rules
-- ====================================
CREATE TABLE IF NOT EXISTS risk_rules (
  id INT PRIMARY KEY AUTO_INCREMENT,
  scenario VARCHAR(150) NOT NULL UNIQUE,
  risk_level VARCHAR(20) NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO risk_rules VALUES
(1, 'Verbal agreement with no documentation', 'High', 'No written proof. Difficult to enforce. Recovery may be impossible in court.'),
(2, 'Business transaction under 500 with verbal contract', 'Low', 'Low financial exposure. Reasonable risk for small transactions.'),
(3, 'Large transaction (>10000) with only email agreement', 'Medium', 'Email is acceptable evidence but lacks formal documentation. Easier to dispute.'),
(4, 'Agreement with multiple conflicting clauses', 'High', 'Ambiguity creates legal uncertainty. Courts will interpret against drafter.'),
(5, 'Contract missing essential terms', 'High', 'Incomplete agreements are unenforceable. Missing price, delivery, or payment terms are critical.'),
(6, 'Partnership agreement without written bylaws', 'High', 'Major legal exposure. Disputes can destroy the business.'),
(7, 'Simple rental agreement with all terms clear', 'Low', 'Low risk if all parties agree in writing. Standard terms reduce complications.'),
(8, 'Employment contract missing termination clause', 'High', 'Ambiguity about termination can lead to costly disputes.'),
(9, 'Insurance transaction with proper documentation', 'Low', 'Well-regulated industry with standard forms. Low risk with proper documentation.');

-- ====================================
-- TABLE 3: Contract Red Flags
-- ====================================
CREATE TABLE IF NOT EXISTS contract_flags (
  id INT PRIMARY KEY AUTO_INCREMENT,
  keyword VARCHAR(100) NOT NULL UNIQUE,
  explanation TEXT NOT NULL,
  severity VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO contract_flags VALUES
(1, 'non-refundable', 'Once payment is made, you cannot get your money back under any circumstances. Highly restrictive and often unfair.', 'High'),
(2, 'no liability', 'The other party cannot be held responsible for damages, even if caused by their negligence. Extremely risky clause.', 'High'),
(3, 'auto-renewal', 'Service or subscription automatically renews after expiration without explicit consent. Often hidden in terms.', 'High'),
(4, 'unlimited liability', 'One party is exposed to unlimited financial risk. Protect yourself by capping liability amounts.', 'High'),
(5, 'binding arbitration', 'Disputes must go to arbitration instead of court. You lose right to sue. Often favors corporations.', 'Medium'),
(6, 'waiver of rights', 'You agree to give up legal rights like the right to sue or claim damages. Major red flag.', 'High'),
(7, 'indemnification clause', 'You agree to cover the other party''s legal costs and damages. Can be extremely expensive.', 'High'),
(8, 'force majeure', 'Contract becomes void due to unforeseen events (natural disaster, pandemic). Can protect or harm depending on terms.', 'Medium'),
(9, 'termination fee', 'Significant penalty for ending the contract early. Some industries use this to lock you in unfairly.', 'Medium'),
(10, 'exclusion clause', 'Specific conditions where one party is not responsible. Verify these don''t exclude normal negligence.', 'Medium'),
(11, 'change of control clause', 'Contract terms change if the company is sold or acquired. You may need to renegotiate or exit.', 'Medium'),
(12, 'non-compete', 'You cannot work for competitors or start similar business for a set period. Restricts your career flexibility.', 'High');

-- ====================================
-- TABLE 4: Penalties
-- ====================================
CREATE TABLE IF NOT EXISTS penalties (
  id INT PRIMARY KEY AUTO_INCREMENT,
  violation VARCHAR(100) NOT NULL UNIQUE,
  fine INT NOT NULL,
  repeat_fine INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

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
(12, 'Data breach (unprotected personal info)', 100000, 500000, 'Privacy');

-- Create indexes for better query performance
CREATE INDEX idx_rights_situation ON rights(situation);
CREATE INDEX idx_risk_rules_scenario ON risk_rules(scenario);
CREATE INDEX idx_contract_flags_keyword ON contract_flags(keyword);
CREATE INDEX idx_penalties_violation ON penalties(violation);

-- Verify data insertion
SELECT 'Rights' as table_name, COUNT(*) as record_count FROM rights
UNION ALL
SELECT 'Risk Rules', COUNT(*) FROM risk_rules
UNION ALL
SELECT 'Contract Flags', COUNT(*) FROM contract_flags
UNION ALL
SELECT 'Penalties', COUNT(*) FROM penalties;