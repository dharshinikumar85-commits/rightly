-- ============================================
-- RIGHTLY - ORACLE DATABASE SETUP
-- For Oracle SQL Plus
-- ============================================

-- ====================================
-- Step 1: Create User (RUN AS ADMIN/DBA)
-- ====================================
-- Uncomment and run if creating new user:
-- CREATE USER rightly IDENTIFIED BY rightly123;
-- GRANT CONNECT, RESOURCE TO rightly;
-- GRANT UNLIMITED TABLESPACE TO rightly;

-- Then connect as: sqlplus rightly/rightly123

-- ====================================
-- TABLE 1: RIGHTS
-- ====================================
CREATE TABLE rights (
  id NUMBER PRIMARY KEY,
  situation VARCHAR2(100) NOT NULL UNIQUE,
  rights_text CLOB NOT NULL,
  actions CLOB NOT NULL,
  suggestions CLOB NOT NULL,
  created_at TIMESTAMP DEFAULT SYSDATE
);

CREATE SEQUENCE rights_seq START WITH 1 INCREMENT BY 1;

INSERT INTO rights VALUES (rights_seq.NEXTVAL, 'Workplace Discrimination', 
'You have the right to work in an environment free from discrimination based on race, gender, religion, or disability. Your employer cannot treat you unfairly based on these protected characteristics.', 
'Document all incidents with dates and times. Report to HR first. File a complaint with the labor board. Keep copies of all communications.', 
'Consult an employment lawyer. Gather evidence carefully. Know your company policy on anti-discrimination. Consider mediation before litigation.', SYSDATE);

INSERT INTO rights VALUES (rights_seq.NEXTVAL, 'Unfair Termination', 
'You cannot be fired without proper cause or notice period as stipulated in labor laws. Your employer must terminate you fairly and provide lawful notice.', 
'Request termination letter in writing. File for unemployment benefits. Consult legal counsel. Preserve all documents related to your employment.', 
'Verify notice period requirements in your contract. Keep all communications. Consider mediation. Review severance package carefully.', SYSDATE);

INSERT INTO rights VALUES (rights_seq.NEXTVAL, 'Wage Theft', 
'You have the right to receive full payment for all work performed, including overtime. Your employer cannot withhold wages or pay below minimum wage.', 
'Keep detailed records of hours worked. Request pay stubs. File complaint with labor department. Calculate total amount owed.', 
'Document all work hours. Calculate unpaid wages. Consider joining a class action suit. Report to labor board immediately.', SYSDATE);

INSERT INTO rights VALUES (rights_seq.NEXTVAL, 'Tenant Rights', 
'You have the right to safe, habitable housing and protection against unlawful evictions. Landlords must follow legal procedures.', 
'Respond to eviction notice within required timeframe. Request written explanation for eviction. Document habitability issues.', 
'Know local rent control laws. Document habitability issues with photos. Seek legal aid services. Request repair notices.', SYSDATE);

INSERT INTO rights VALUES (rights_seq.NEXTVAL, 'Consumer Protection', 
'You have the right to goods/services that are safe, as advertised, and come with proper warranties. Sellers cannot mislead consumers.', 
'Request refund or replacement. File complaint with consumer protection agency. Document the issue with photos and receipts.', 
'Keep receipts and warranties. Report to BBB. Report to regulatory agencies if needed. Keep communication records.', SYSDATE);

INSERT INTO rights VALUES (rights_seq.NEXTVAL, 'Privacy Rights', 
'You have the right to privacy and protection of your personal data from unauthorized use. Your data must be handled securely.', 
'Request access to your data held by organizations. File data breach report. Send cease and desist letter. Initiate legal action if needed.', 
'Understand GDPR/local privacy laws. Monitor credit reports. Consider identity theft protection. Review privacy policies.', SYSDATE);

-- ====================================
-- TABLE 2: RISK RULES
-- ====================================
CREATE TABLE risk_rules (
  id NUMBER PRIMARY KEY,
  scenario VARCHAR2(150) NOT NULL UNIQUE,
  risk_level VARCHAR2(20) NOT NULL,
  reason CLOB NOT NULL,
  created_at TIMESTAMP DEFAULT SYSDATE
);

CREATE SEQUENCE risk_seq START WITH 1 INCREMENT BY 1;

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Verbal agreement with no documentation', 'High', 
'No written proof exists. Difficult to enforce in court. Recovery may be impossible without documentation. Conflicting memories can lead to disputes.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Business transaction under 500 with verbal contract', 'Low', 
'Low financial exposure. Reasonable risk for small transactions. Easy to recover through small claims court if needed.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Large transaction (>10000) with only email agreement', 'Medium', 
'Email is acceptable evidence but lacks formal documentation. Easier to dispute authenticity. Proper contracts recommended.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Agreement with multiple conflicting clauses', 'High', 
'Ambiguity creates legal uncertainty. Courts interpret against the drafter. Can lead to costly litigation. Re-negotiate recommended.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Contract missing essential terms', 'High', 
'Incomplete agreements are unenforceable. Missing price, delivery, or payment terms are critical. Contract likely void.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Partnership agreement without written bylaws', 'High', 
'Major legal exposure. Disputes can destroy the business. Default rules may not reflect partners'' intentions. Legal draft essential.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Simple rental agreement with all terms clear', 'Low', 
'Low risk if all parties agree in writing. Standard terms reduce complications. Legal clarity protects both parties.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Employment contract missing termination clause', 'High', 
'Ambiguity about termination can lead to costly disputes. Rights unclear for both employer and employee. Clarify immediately.', SYSDATE);

INSERT INTO risk_rules VALUES (risk_seq.NEXTVAL, 'Insurance transaction with proper documentation', 'Low', 
'Well-regulated industry with standard forms. Low risk with proper documentation. Coverage clearly defined.', SYSDATE);

-- ====================================
-- TABLE 3: CONTRACT FLAGS
-- ====================================
CREATE TABLE contract_flags (
  id NUMBER PRIMARY KEY,
  keyword VARCHAR2(100) NOT NULL UNIQUE,
  explanation CLOB NOT NULL,
  severity VARCHAR2(20) NOT NULL,
  created_at TIMESTAMP DEFAULT SYSDATE
);

CREATE SEQUENCE flags_seq START WITH 1 INCREMENT BY 1;

INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'non-refundable', 'Once payment is made, you cannot get your money back. Highly restrictive and often unfair. Avoid if possible.', 'High', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'no liability', 'The other party cannot be held responsible for damages. Extremely risky clause. Negotiate strongly against this.', 'High', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'auto-renewal', 'Service automatically renews after expiration without explicit consent. Often hidden in terms. Watch for recurring charges.', 'High', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'unlimited liability', 'One party is exposed to unlimited financial risk. Protect yourself by capping liability amounts. Unacceptable for most contracts.', 'High', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'binding arbitration', 'Disputes must go to arbitration instead of court. You lose right to sue. Often favors corporations. Understand implications.', 'Medium', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'waiver of rights', 'You agree to give up legal rights like the right to sue or claim damages. Major red flag. Do not accept lightly.', 'High', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'indemnification clause', 'You agree to cover the other party''s legal costs and damages. Can be extremely expensive. Limit scope carefully.', 'High', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'force majeure', 'Contract becomes void due to unforeseen events (natural disaster, pandemic). Can protect or harm depending on terms. Review carefully.', 'Medium', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'termination fee', 'Significant penalty for ending contract early. Some industries use this to lock you in unfairly. Negotiate lower penalties.', 'Medium', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'exclusion clause', 'Specific conditions where one party not responsible. Verify these don''t exclude normal negligence. Clarify boundaries.', 'Medium', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'change of control clause', 'Contract terms change if company is sold. You may need to renegotiate or exit. Protect your interests.', 'Medium', SYSDATE);
INSERT INTO contract_flags VALUES (flags_seq.NEXTVAL, 'non-compete', 'You cannot work for competitors or start similar business for set period. Restricts career flexibility. Negotiate scope.', 'High', SYSDATE);

-- ====================================
-- TABLE 4: PENALTIES
-- ====================================
CREATE TABLE penalties (
  id NUMBER PRIMARY KEY,
  violation VARCHAR2(100) NOT NULL UNIQUE,
  fine NUMBER NOT NULL,
  repeat_fine NUMBER NOT NULL,
  category VARCHAR2(50) NOT NULL,
  created_at TIMESTAMP DEFAULT SYSDATE
);

CREATE SEQUENCE penalty_seq START WITH 1 INCREMENT BY 1;

INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Speeding (20-40 km/h over limit)', 5000, 15000, 'Traffic Violation', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Running red light', 7500, 22500, 'Traffic Violation', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Driving without license', 10000, 30000, 'Traffic Violation', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Drunk driving', 15000, 50000, 'Traffic Violation', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Environmental pollution', 25000, 100000, 'Environmental', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Illegal dumping', 20000, 75000, 'Environmental', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Labor law violation (underpayment)', 50000, 200000, 'Employment', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Child labor violation', 100000, 500000, 'Employment', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Product safety violation', 30000, 150000, 'Consumer Protection', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'False advertising', 40000, 175000, 'Consumer Protection', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Unauthorized data collection', 50000, 250000, 'Privacy', SYSDATE);
INSERT INTO penalties VALUES (penalty_seq.NEXTVAL, 'Data breach (unprotected info)', 100000, 500000, 'Privacy', SYSDATE);

-- ====================================
-- CREATE INDEXES
-- ====================================
CREATE INDEX idx_rights_situation ON rights(situation);
CREATE INDEX idx_risk_scenario ON risk_rules(scenario);
CREATE INDEX idx_contract_keyword ON contract_flags(keyword);
CREATE INDEX idx_penalties_violation ON penalties(violation);

-- ====================================
-- VERIFY DATA
-- ====================================
SELECT 'Rights' as table_name, COUNT(*) as record_count FROM rights
UNION ALL
SELECT 'Risk Rules', COUNT(*) FROM risk_rules
UNION ALL
SELECT 'Contract Flags', COUNT(*) FROM contract_flags
UNION ALL
SELECT 'Penalties', COUNT(*) FROM penalties;

-- ====================================
-- COMMIT CHANGES
-- ====================================
COMMIT;