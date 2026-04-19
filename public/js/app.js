const database = {
    rights: [
        { id: 1, title: 'Student harassment in school/college', description: 'Bullying, intimidation or unfair treatment at educational institutions.', laws: ['Right to equality (Article 14)', 'Protection from harassment under POSH rules for students', 'Juvenile Justice Act for minors'], actions: ['Report incident to institution authority', 'Collect evidence and witness statements', 'Approach local child welfare committee or police'], helpline: ['National Helpline for Students: 1098', 'University grievance cell', 'Local police control room'] },
        { id: 2, title: 'Workplace harassment', description: 'Unwanted behavior or discrimination by employer or colleagues at work.', laws: ['POSH Act 2013', 'Industrial Employment (Standing Orders) Act', 'Constitutional right to equality'], actions: ['Document each incident with dates', 'Submit written complaint to POSH committee', 'Seek legal counsel if internal remedy fails'], helpline: ['POSH helpline at your workplace', 'Labour department grievance portal', 'Local womens cell'] },
        { id: 3, title: 'Police misconduct / illegal detention', description: 'Mistreatment by police officers or detention without due process.', laws: ['Article 21: Right to life and personal liberty', 'Section 41 of CrPC for arrest procedure', 'NHRC guidelines for police conduct'], actions: ['Record details and seek legal aid', 'File complaint with DGP or state police complaint authority', 'Approach magistrate for habeas corpus petition'], helpline: ['NHRC: 1916', 'State human rights commission', 'Legal aid cell'] },
        { id: 4, title: 'Consumer fraud / online scam', description: 'Misleading products, fake websites, or fraud in online purchases.', laws: ['Consumer Protection Act 2019', 'IT Act 2000 for cyber fraud', 'Payment and settlement regulations'], actions: ['Collect invoices and screenshots', 'File complaint on National Consumer Helpline', 'Request refund from bank or payment gateway'], helpline: ['National Consumer Helpline: 1915', 'Cyber Crime Cell', 'Bank grievance redressal'] },
        { id: 5, title: 'Cyberbullying / online threats', description: 'Harassment, threats, or privacy violation online.', laws: ['IT Act sections 66A/67/67A', 'IPC section 507 for criminal intimidation', 'Section 354D for stalking'], actions: ['Save messages and screenshots', 'Report to social media platform', 'File cybercrime complaint with local police'], helpline: ['Cyber Crime Helpline: 1930', 'National Commission for Women', 'Legal aid organizations'] },
        { id: 6, title: 'Domestic violence', description: 'Physical, emotional or economic abuse within family or household.', laws: ['Protection of Women from Domestic Violence Act 2005', 'IPC section 498A', 'Right to live with dignity under Article 21'], actions: ['Seek medical help and preserve evidence', 'Approach womens shelter or mediation centre', 'File DV complaint with local police or magistrate'], helpline: ['National Domestic Violence Helpline: 181', 'Womens Helpline: 1091', 'Legal services authority'] },
        { id: 7, title: 'Child labour exploitation', description: 'Use of children for work that harms health or education.', laws: ['Child Labour (Prohibition and Regulation) Act', 'Right of Children to Free and Compulsory Education Act', 'Juvenile Justice Act'], actions: ['Report to Labour Inspector', 'Contact child welfare committee', 'File complaint with State Commission for Protection of Child Rights'], helpline: ['Childline: 1098', 'National Commission for Protection of Child Rights'] },
        { id: 8, title: 'Salary not paid / workplace exploitation', description: 'Delayed wages or unfair labor practices by employer.', laws: ['Minimum Wages Act', 'Payment of Wages Act', 'Industrial Disputes Act'], actions: ['Send written demand notice', 'File complaint with labour commissioner', 'Seek support from trade union or legal aid'], helpline: ['Labour helpline (state-specific)', 'National Career Service'] },
        { id: 9, title: 'Discrimination (caste/religion/gender)', description: 'Unfair treatment based on caste, religion, gender or other identity.', laws: ['Constitution Article 15 and 17', 'Scheduled Castes and Tribes (Prevention of Atrocities) Act', 'Sexual Harassment at Workplace Act'], actions: ['Document discriminatory acts', 'Approach human rights commission or employer committee', 'File lodged complaint under relevant act'], helpline: ['NHRC: 1916', 'NCW: 1091', 'State human rights commission'] },
        { id: 10, title: 'Road accident / insurance issue', description: 'Traffic collisions, insurance claim disputes or third-party damage.', laws: ['Motor Vehicles Act 1988', 'Insurance Regulatory and Development Authority guidelines', 'Compensation rules under MV Act'], actions: ['Exchange details and collect police report', 'Notify insurer immediately', 'File claim and legal notice if needed'], helpline: ['Motor Vehicle Helpline: 103', 'Insurance Ombudsman'] },
        { id: 11, title: 'Medical negligence', description: 'Careless treatment or avoidable injury by healthcare providers.', laws: ['Consumer Protection Act', 'Medical Council guidelines', 'Indian Penal Code Section 304A'], actions: ['Preserve medical records and bills', 'Obtain independent medical opinion', 'File complaint with medical council or consumer court'], helpline: ['Medical Council grievance cell', 'National Health Portal'] },
        { id: 12, title: 'Bank fraud / unauthorized transaction', description: 'Unauthorized debit cards or fraudulent banking activity.', laws: ['Banking Regulation Act', 'IT Act for cyber fraud', 'Consumer Protection Act'], actions: ['Report to bank immediately', 'Freeze account and dispute transaction', 'File police FIR and cybercrime complaint'], helpline: ['Bank grievance redressal', 'Cyber Crime Cell'] },
        { id: 13, title: 'Online shopping scam', description: 'Fake sellers, no delivery or counterfeit goods online.', laws: ['Consumer Protection Act', 'IT Act 2000', 'Essential Commodities Act'], actions: ['Keep order details and chat logs', 'File complaint on consumer portal', 'Contact payment provider for chargeback'], helpline: ['National Consumer Helpline: 1915', 'E-commerce grievance redressal'] },
        { id: 14, title: 'Tenant–landlord dispute', description: 'Rent issues, eviction threats, or security deposit problems.', laws: ['Rent Control Act (state-specific)', 'Transfer of Property Act', 'Indian Contract Act'], actions: ['Review lease agreement', 'Send legal notice if eviction is unfair', 'Approach rent authority or civil court'], helpline: ['State rent authority', 'Legal aid clinics'] },
        { id: 15, title: 'False FIR / wrong accusation', description: 'Being wrongly accused or arrested under a false complaint.', laws: ['IPC Section 211/487', 'Article 21 right to liberty', 'Criminal Procedure Code safeguards'], actions: ['Seek immediate legal representation', 'File counter-FIR for defamation', 'Approach magistrate for bail and protection'], helpline: ['Legal aid authority', 'State legal services commission'] },
        { id: 16, title: 'Denied entry in public place', description: 'Refusal of service or access in a hotel, transport, or public venue.', laws: ['Constitution Article 15', 'Civil Rights Protection Act', 'Consumer Protection Act'], actions: ['Document event and witness names', 'File complaint with police or consumer forum', 'Seek advice from rights groups'], helpline: ['Public grievances portal', 'Legal aid commission'] },
        { id: 17, title: 'Illegal traffic fine / corruption', description: 'Unjust traffic ticket or bribery demand by officials.', laws: ['Motor Vehicles Act', 'Prevention of Corruption Act', 'Article 21 safeguards'], actions: ['Ask for written challan', 'Avoid paying bribes', 'File complaint with traffic police or anti-corruption bureau'], helpline: ['Traffic police control room', 'Anti-Corruption Helpline'] },
        { id: 18, title: 'Exam / education issue', description: 'Unfair exam conduct, denied admission, or education-related grievance.', laws: ['Right to Education Act', 'University regulations', 'Consumer protection for coaching services'], actions: ['Collect documents and notices', 'Write to institution authorities', 'Approach education grievance cell or court'], helpline: ['University grievance cell', 'State education department'] },
        { id: 19, title: 'Data privacy violation', description: 'Unauthorized use or sharing of personal information.', laws: ['IT Act section 72A', 'Personal Data Protection framework', 'Constitutional right to privacy'], actions: ['Send data access request', 'File complaint with data protection authority', 'Seek legal advice for breach claims'], helpline: ['Data protection authority', 'Cyber Crime Cell'] },
        { id: 20, title: 'Salary deduction issues', description: 'Unlawful deductions, missing overtime pay or salary cuts.', laws: ['Payment of Wages Act', 'Minimum Wages Act', 'Labour laws for pay protection'], actions: ['Review salary slip and employment contract', 'Report to labour inspector', 'File claim with labour commissioner'], helpline: ['Labour grievance cell', 'State labour department'] }
    ],
    riskRules: [
        { id: 1, scenario: 'Verbal argument in public', risk_level: 'Low', reason: 'A heated public argument is unlikely to produce legal liability without threats or assault.', action: 'Remain calm and avoid escalation. Document key details if needed.' },
        { id: 2, scenario: 'Offensive social media messages', risk_level: 'Medium', reason: 'Social media speech may attract defamation or IPC insult charges.', action: 'Remove offensive content and apologize if necessary. Avoid sharing further abusive posts.' },
        { id: 3, scenario: 'Borrowing money without agreement', risk_level: 'Medium', reason: 'No written contract makes recovery harder if repayment fails.', action: 'Seek written terms or formalize the loan. Keep evidence of transfers.' },
        { id: 4, scenario: 'Wrong UPI transaction', risk_level: 'Low', reason: 'Banks generally have established processes for unauthorized transfers.', action: 'Report to bank immediately and file a complaint with cyber cell.' },
        { id: 5, scenario: 'Leaving job without notice', risk_level: 'Medium', reason: 'Breach of employment terms may expose you to compensation claims.', action: 'Review contract obligations and communicate with employer formally.' },
        { id: 6, scenario: 'Buying from unknown seller', risk_level: 'High', reason: 'Risk of fraud or counterfeit goods is high without trusted verification.', action: 'Use secure payment methods and verify seller credentials.' },
        { id: 7, scenario: 'Minor traffic violation', risk_level: 'Low', reason: 'Small infractions usually result in fines rather than serious criminal liability.', action: 'Pay challan promptly and avoid repeat violations.' },
        { id: 8, scenario: 'Physical fight / assault', risk_level: 'High', reason: 'Physical violence can attract criminal charges regardless of provocation.', action: 'Avoid violence and seek defense advice if accused.' },
        { id: 9, scenario: 'Sharing private photos without consent', risk_level: 'High', reason: 'This can constitute voyeurism or invasion of privacy under the IT Act.', action: 'Delete material and consult a lawyer. File a cybercrime complaint if necessary.' },
        { id: 10, scenario: 'Non-payment of rent', risk_level: 'Medium', reason: 'Landlord can seek eviction or legal recovery for dues.', action: 'Negotiate payment plan and document communication.' },
        { id: 11, scenario: 'Spreading false information', risk_level: 'High', reason: 'False statements may lead to defamation or public order charges.', action: 'Correct the information and avoid sharing unverified claims.' },
        { id: 12, scenario: 'Underage driving', risk_level: 'High', reason: 'Driving without a license is a strict offence under the Motor Vehicles Act.', action: 'Do not drive until eligible and licensed.' },
        { id: 13, scenario: 'Workplace harassment behavior', risk_level: 'Medium', reason: 'Harassment can escalate to POSH or labor disputes if not addressed.', action: 'Report the conduct and preserve evidence.' },
        { id: 14, scenario: 'Payment fraud / non-delivery service', risk_level: 'High', reason: 'Payment fraud is actionable and common in unregulated online transactions.', action: 'File a complaint with the payment provider and cybercrime cell.' },
        { id: 15, scenario: 'Hacking / unauthorized access', risk_level: 'High', reason: 'Unauthorized access violates IT laws and can carry severe penalties.', action: 'Secure systems and report the breach to authorities immediately.' }
    ],
    contractFlags: [
        { id: 1, keyword: 'non-refundable', explanation: 'The clause prevents any refund or cancellation, even when the service is not delivered.', severity: 'High' },
        { id: 2, keyword: 'no liability', explanation: 'The other party avoids responsibility for damages, leaving you unprotected.', severity: 'High' },
        { id: 3, keyword: 'auto-renewal', explanation: 'The contract automatically renews and may lock in recurring payments.', severity: 'Medium' },
        { id: 4, keyword: 'binding arbitration', explanation: 'Disputes are settled outside court, limiting your access to public legal remedies.', severity: 'Medium' },
        { id: 5, keyword: 'termination fee', explanation: 'Early exit penalties may be unfair and expensive.', severity: 'Medium' },
        { id: 6, keyword: 'indemnification', explanation: 'You agree to cover the other party’s losses, which can be very costly.', severity: 'High' },
        { id: 7, keyword: 'unlimited liability', explanation: 'Liability is not capped, exposing you to unlimited financial risk.', severity: 'High' },
        { id: 8, keyword: 'force majeure', explanation: 'The clause may excuse non-performance, potentially leaving you vulnerable.', severity: 'Medium' },
        { id: 9, keyword: 'change of control', explanation: 'The contract may change terms if the company changes ownership.', severity: 'Medium' }
    ],
    penalties: [
        { id: 1, violation: 'Speeding (20-40 km/h over limit)', fine: 5000, repeat_fine: 15000, category: 'Traffic Violation' },
        { id: 2, violation: 'Running red light', fine: 7500, repeat_fine: 22500, category: 'Traffic Violation' },
        { id: 3, violation: 'Driving without license', fine: 10000, repeat_fine: 30000, category: 'Traffic Violation' },
        { id: 4, violation: 'Drunk driving', fine: 15000, repeat_fine: 50000, category: 'Traffic Violation' },
        { id: 5, violation: 'Illegal dumping', fine: 20000, repeat_fine: 75000, category: 'Environmental' },
        { id: 6, violation: 'Underpayment of wages', fine: 50000, repeat_fine: 200000, category: 'Employment' },
        { id: 7, violation: 'Child labour violation', fine: 100000, repeat_fine: 500000, category: 'Employment' },
        { id: 8, violation: 'Unauthorized data collection', fine: 50000, repeat_fine: 250000, category: 'Privacy' },
        { id: 9, violation: 'False advertising', fine: 40000, repeat_fine: 175000, category: 'Consumer Protection' },
        { id: 10, violation: 'Product safety violation', fine: 30000, repeat_fine: 150000, category: 'Consumer Protection' }
    ]
};

const pageConfig = {
    home: { title: 'Dashboard' },
    rights: { title: 'Know Your Rights' },
    risk: { title: 'Legal Risk Predictor' },
    contract: { title: 'Contract Detector' },
    complaint: { title: 'Complaint Generator' },
    penalty: { title: 'Penalty Estimator' },
    about: { title: 'About RIGHTLY' },
    settings: { title: 'Settings' }
};

let currentContractText = '';
let currentComplaintHtml = '';

window.addEventListener('DOMContentLoaded', initializeApp);

function initializeApp() {
    setupNavigation();
    buildScenarioCards();
    buildRiskCards();
    populatePenaltyViolations();
    updatePageTitle('home');
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-item');
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const page = button.dataset.page;
            navigateToPage(page);
        });
    });
}

function navigateToPage(page) {
    document.querySelectorAll('.page').forEach(section => {
        section.classList.toggle('active', section.id === `page-${page}`);
    });
    document.querySelectorAll('.nav-item').forEach(button => {
        button.classList.toggle('active', button.dataset.page === page);
    });
    updatePageTitle(page);
}

function updatePageTitle(page) {
    const titleText = pageConfig[page]?.title || 'RIGHTLY';
    document.getElementById('page-title-text').textContent = titleText;
}

function buildScenarioCards() {
    const grid = document.getElementById('scenario-grid');
    grid.innerHTML = '';
    database.rights.forEach(item => {
        const card = document.createElement('div');
        card.className = 'scenario-card';
        card.innerHTML = `
            <div>
                <div class="scenario-title">${item.title}</div>
                <p>${item.description}</p>
            </div>
            <div class="scenario-actions">
                <span class="action-pill" onclick="showScenarioDetail(${item.id})">Know Your Rights</span>
                <span class="action-pill" onclick="showScenarioDetail(${item.id})">What to Do</span>
                <span class="action-pill" onclick="showScenarioDetail(${item.id})">Get Help</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function showScenarioDetail(id) {
    const scenario = database.rights.find(item => item.id === id);
    const container = document.getElementById('scenario-detail');
    if (!scenario) return;
    container.innerHTML = `
        <div class="detail-card">
            <div class="detail-header">
                <span class="section-label">Scenario</span>
                <h3>${scenario.title}</h3>
                <p>${scenario.description}</p>
            </div>
            <div class="detail-section">
                <h4>Applicable Laws & Rights</h4>
                <ul>${scenario.laws.map(law => `<li>${law}</li>`).join('')}</ul>
            </div>
            <div class="detail-section">
                <h4>Step-by-step Actions</h4>
                <ul>${scenario.actions.map(action => `<li>${action}</li>`).join('')}</ul>
            </div>
            <div class="detail-section">
                <h4>Helpline & Official Links</h4>
                <ul>${scenario.helpline.map(item => `<li>${item}</li>`).join('')}</ul>
            </div>
        </div>
    `;
}

function buildRiskCards() {
    const grid = document.getElementById('risk-grid');
    grid.innerHTML = '';
    database.riskRules.forEach(item => {
        const card = document.createElement('div');
        card.className = 'risk-card';
        card.innerHTML = `
            <div>
                <div class="risk-title">${item.scenario}</div>
                <p>${item.reason}</p>
            </div>
            <div class="risk-footer">
                <span class="status-badge ${item.risk_level.toLowerCase()}">${item.risk_level}</span>
                <span class="action-pill" onclick="showRiskDetail(${item.id})">View Details</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function showRiskDetail(id) {
    const rule = database.riskRules.find(item => item.id === id);
    const container = document.getElementById('risk-detail');
    if (!rule) return;
    container.innerHTML = `
        <div class="detail-card">
            <div class="detail-header">
                <span class="section-label">Risk Assessment</span>
                <h3>${rule.scenario}</h3>
                <span class="highlight-badge ${rule.risk_level.toLowerCase()}">${rule.risk_level} Risk</span>
            </div>
            <div class="detail-section">
                <h4>Why this risk exists</h4>
                <p>${rule.reason}</p>
            </div>
            <div class="detail-section">
                <h4>Suggested Action</h4>
                <p>${rule.action}</p>
            </div>
        </div>
    `;
}

function handleContractUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const progress = document.getElementById('ocr-progress');
    progress.textContent = 'Extracting text from image...';
    Tesseract.recognize(file, 'eng', { logger: m => {
        if (m.status === 'recognizing text') {
            progress.textContent = `OCR progress: ${Math.round(m.progress * 100)}%`;
        }
    }}).then(result => {
        currentContractText = result.data.text.trim();
        document.getElementById('contract-input-text').value = currentContractText;
        progress.textContent = 'OCR extraction complete. Ready to scan.';
    }).catch(() => {
        progress.textContent = 'OCR failed. Please try a clearer image.';
    });
}

function scanContractText() {
    const input = document.getElementById('contract-input-text').value.trim();
    if (!input) {
        alert('Please paste contract text or upload an image first.');
        return;
    }
    currentContractText = input;
    const lowerText = input.toLowerCase();
    const findings = database.contractFlags.filter(flag => lowerText.includes(flag.keyword.toLowerCase()));
    const container = document.getElementById('contract-results');
    if (findings.length === 0) {
        container.innerHTML = `
            <div class="detail-card">
                <div class="empty-state">
                    <i class="fas fa-check-circle"></i>
                    <p>No red flags detected in the scanned text.</p>
                    <p>Always verify with a legal expert for important contracts.</p>
                </div>
            </div>
        `;
        return;
    }
    container.innerHTML = `
        <div class="detail-card">
            <div class="detail-header">
                <span class="section-label">Contract Analysis</span>
                <h3>${findings.length} Risk Flag${findings.length > 1 ? 's' : ''} Detected</h3>
            </div>
            ${findings.map(flag => `
                <div class="detail-section">
                    <h4>${flag.keyword}</h4>
                    <p>${flag.explanation}</p>
                    <span class="highlight-badge ${flag.severity.toLowerCase()}">${flag.severity}</span>
                </div>
            `).join('')}
        </div>
    `;
}

function generateComplaint() {
    const name = document.getElementById('complainant-name').value.trim();
    const email = document.getElementById('complainant-email').value.trim();
    const phone = document.getElementById('complainant-phone').value.trim();
    const recipient = document.getElementById('complaint-recipient').value.trim();
    const location = document.getElementById('complaint-location').value.trim();
    const subject = document.getElementById('complaint-subject').value.trim();
    const details = document.getElementById('complaint-details').value.trim();

    if (!name || !email || !phone || !recipient || !location || !subject || !details) {
        alert('Please complete all required fields before generating the complaint.');
        return;
    }

    const date = formatDate(new Date());
    currentComplaintHtml = `
        <div class="complaint-preview-content">
            <div class="complaint-date">${location} | ${date}</div>
            <div class="complaint-header">Complaint Letter</div>
            <div class="complaint-body">
                <p>To,<br>${recipient}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p>Respected Sir / Madam,</p>
                <p>I, ${name}, hereby submit this complaint regarding the following matter:</p>
                <p>${details.replace(/\n/g, '<br>')}</p>
                <p>I request that this matter be investigated immediately and appropriate action be taken at the earliest.</p>
                <p>Please acknowledge receipt of this letter and keep me informed of the progress.</p>
            </div>
            <div class="complaint-signature">
                <p>Yours faithfully,</p>
                <p><strong>${name}</strong><br>Email: ${email}<br>Phone: ${phone}</p>
            </div>
        </div>
    `;
    document.getElementById('complaint-preview').innerHTML = currentComplaintHtml;
    document.getElementById('copy-complaint-btn').style.display = 'inline-flex';
    document.getElementById('download-complaint-btn').style.display = 'inline-flex';
}

function copyComplaint() {
    if (!currentComplaintHtml) {
        alert('Please generate the complaint letter first.');
        return;
    }
    const temp = document.createElement('textarea');
    temp.value = document.getElementById('complaint-preview').innerText;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
    alert('Complaint letter copied to clipboard.');
}

function downloadComplaintPDF() {
    if (!currentComplaintHtml) {
        alert('Please generate the complaint letter first.');
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const html = document.createElement('div');
    html.innerHTML = currentComplaintHtml;

    const lines = html.innerText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
    let y = 60;
    doc.setFontSize(14);
    doc.text('Complaint Letter', 40, y);
    y += 30;
    doc.setFontSize(11);
    lines.forEach(line => {
        if (y > 760) {
            doc.addPage();
            y = 40;
        }
        doc.text(line, 40, y, { maxWidth: 520 });
        y += 18;
    });
    doc.save('RIGHTLY_Complaint_Letter.pdf');
}

function populatePenaltyViolations() {
    const select = document.getElementById('violation-type');
    select.innerHTML = '<option value="">-- Choose Violation --</option>';
    database.penalties.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = item.violation;
        select.appendChild(option);
    });
}

function estimatePenalty() {
    const id = parseInt(document.getElementById('violation-type').value, 10);
    if (!id) {
        alert('Please select a violation type.');
        return;
    }
    const penalty = database.penalties.find(item => item.id === id);
    const container = document.getElementById('penalty-result');
    container.innerHTML = `
        <div class="penalty-card">
            <div class="penalty-violation">${penalty.violation}</div>
            <div class="penalty-category">Category: ${penalty.category}</div>
            <div class="penalty-row">
                <div class="penalty-item">
                    <div class="penalty-label">Fine amount</div>
                    <div class="penalty-amount">₹${penalty.fine.toLocaleString()}</div>
                </div>
                <div class="penalty-item">
                    <div class="penalty-label">Repeat offense fine</div>
                    <div class="penalty-amount">₹${penalty.repeat_fine.toLocaleString()}</div>
                </div>
            </div>
            <div class="detail-section">
                <h4>Guidance</h4>
                <p>Use this estimate as a general reference. Actual penalties may vary based on facts, jurisdiction, and legal proceedings.</p>
            </div>
        </div>
    `;
}

function formatDate(date) {
    return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
}
