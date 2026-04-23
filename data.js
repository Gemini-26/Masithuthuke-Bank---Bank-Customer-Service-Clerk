/* ============================================================
   MASITHUTHUKE BANK — SCENARIO DATA
   Bank Customer Service Clerk | SAQA 110240
   ============================================================ */

const scenarios = [
  {
    title: "Scenario 1.1 — Contractual capacity",
    desc: "Thando Maseko (19) wants to open a student savings account. She has her student card and ID but is unsure of all requirements.",
    badge: "Account Opening", badgeType: "",
    customer: { name: "Thando Maseko", age: 19, id: "0603145678082", initials: "TM", avClass: "av-blue",
      type: "Student", employer: "Cape Town University", phone: "071 234 5678", email: "t.maseko@uct.ac.za" },
    docs: [
      { name: "SA Identity Document", status: "ok" },
      { name: "Student Card", status: "ok" },
      { name: "Proof of address", status: "missing" },
      { name: "Student registration letter", status: "missing" }
    ],
    accounts: [], txns: [],
    steps: [
      "Welcome the customer politely and introduce yourself",
      "Ask for and verify the ID document",
      "Confirm the customer is 18+ and has legal capacity to open an account",
      "Check and list required KYC documents against the bank's checklist",
      "Note missing documents (proof of address, registration letter)",
      "Clearly explain the importance of KYC in fraud prevention",
      "Advise the customer to return with outstanding documents"
    ],
    actions: [
      { label: "Verify ID — Thando Maseko", key: "verify_id", msg: "ID verified: 0603145678082 — Valid SA ID. DOB: 14 Jun 2006. Age: 19. ✓ Legally capable to transact in own name.", type: "success" },
      { label: "Check KYC requirements on system", key: "kyc_check", msg: "KYC check: Student savings account requires — SA ID ✓, Proof of address ✗, Student registration letter ✗. Two documents still required.", type: "warn" },
      { label: "Log incomplete application", key: "log_incomplete", msg: "Application logged as incomplete. Reference: APP-20260423-0041. Customer advised to return with outstanding documents.", type: "info" }
    ],
    tips: "FICA tip: Under the Financial Intelligence Centre Act (FICA), banks must verify identity and residential address before opening accounts. Always explain why these documents are required — transparency builds trust."
  },
  {
    title: "Scenario 1.2 — Debit order dispute",
    desc: "Mr. Daniels is at the counter because his gym debit order went off twice in the same month. He wants a reversal.",
    badge: "Dispute", badgeType: "warn",
    customer: { name: "Clinton Daniels", age: 34, id: "9207125678083", initials: "CD", avClass: "av-teal",
      type: "Employed", employer: "City of Cape Town", phone: "082 345 6789", email: "c.daniels@personal.co.za" },
    docs: [],
    accounts: [
      { type: "Cheque Account", number: "4098 2345 61", balance: "R 2,340.00" }
    ],
    txns: [
      { desc: "Planet Fitness Debit Order", date: "03 Apr 2026", amt: "-R 299.00", type: "debit" },
      { desc: "Planet Fitness Debit Order (DUPLICATE)", date: "03 Apr 2026", amt: "-R 299.00", type: "debit", flag: true },
      { desc: "Salary Credit", date: "01 Apr 2026", amt: "+R 18,450.00", type: "credit" },
      { desc: "Shoprite Groceries", date: "28 Mar 2026", amt: "-R 856.00", type: "debit" }
    ],
    steps: [
      "Greet Mr. Daniels courteously and verify his identity",
      "Access the customer's account and transaction history",
      "Locate and confirm the duplicate debit order entries",
      "Log a formal debit order dispute on the system",
      "Initiate a reversal request for the duplicate charge",
      "Explain the turnaround time (typically 7–10 business days)",
      "Confirm details with customer and thank them for their patience"
    ],
    actions: [
      { label: "Verify identity — Mr. Daniels", key: "verify_daniels", msg: "Identity verified: ID ending …083. Account 4098 2345 61 confirmed. Customer authenticated. ✓", type: "success" },
      { label: "Log debit order dispute on system", key: "log_dispute", msg: "Dispute logged. Reference: DIS-20260423-0178. Duplicate debit of R299.00 on 03 Apr 2026 flagged. Escalated to Disputes Department.", type: "info" },
      { label: "Submit reversal request", key: "reversal", msg: "Reversal request submitted for R299.00. Expected credit: 7–10 business days. Customer to be notified by SMS once resolved.", type: "success" }
    ],
    tips: "Procedure tip: Always give the customer a dispute reference number and the expected resolution timeframe. Confirm their contact details are current so they receive the SMS notification."
  },
  {
    title: "Scenario 1.3 — Products & benefits",
    desc: "Ms. Naicker is a small business owner interested in products to help manage her cash flow.",
    badge: "Product Advice", badgeType: "",
    customer: { name: "Priya Naicker", age: 41, id: "8304175678081", initials: "PN", avClass: "av-amber",
      type: "Business Owner", employer: "Naicker Trading CC", phone: "073 456 7890", email: "priya@naickertrading.co.za" },
    docs: [], accounts: [], txns: [],
    products: [
      { name: "Business Current Account", feats: "Unlimited transactions, dedicated business app, debit card, R95/month fee, free EFTs up to 30/month." },
      { name: "Business Overdraft Facility", feats: "Up to R250 000 facility, interest charged only when used, flexible repayment, linked to current account." },
      { name: "Business Savings Account", feats: "Earn 5.5% p.a. interest, no monthly fee, ideal for surplus cash, 48-hr notice required for withdrawal." },
      { name: "Point-of-Sale Solution", feats: "Accept card payments in-store, R149/month terminal rental, competitive transaction rates." }
    ],
    steps: [
      "Greet Ms. Naicker and ask open-ended needs-based questions",
      "Understand her daily banking habits and cash flow challenges",
      "Recommend at least two suitable products by name",
      "Explain features, benefits, fees and conditions for each product",
      "Use simple, practical examples to aid understanding",
      "Confirm understanding and invite her to compare options at leisure"
    ],
    actions: [
      { label: "Pull up business product catalogue", key: "catalogue", msg: "Business product catalogue loaded. Current Account, Overdraft, Business Savings and POS solutions displayed for discussion.", type: "info" },
      { label: "Record customer needs on system", key: "record_needs", msg: "Customer needs logged: Small business, cash flow management, occasional overdraft needed. Products matched: Business Current Account + Overdraft Facility.", type: "success" },
      { label: "Print product comparison sheet", key: "print_sheet", msg: "Product comparison sheet printed for Ms. Naicker to take away and review. Branch contact details included.", type: "success" }
    ],
    tips: "NCA tip: The National Credit Act requires that credit products (like overdrafts) are only offered if affordable and suitable. Always conduct an affordability assessment before recommending credit."
  },
  {
    title: "Scenario 1.4 — Document capture",
    desc: "Mr. Hlatshwayo wants to increase his credit card limit. He submits his latest payslip and a utility bill.",
    badge: "Limit Review", badgeType: "",
    customer: { name: "Sipho Hlatshwayo", age: 38, id: "8602145678084", initials: "SH", avClass: "av-teal",
      type: "Employed", employer: "Eskom Holdings", phone: "083 567 8901", email: "s.hlatshwayo@email.co.za" },
    docs: [
      { name: "SA Identity Document", status: "ok" },
      { name: "Payslip (March 2026)", status: "ok" },
      { name: "Utility bill (within 3 months)", status: "ok" },
      { name: "Last 3 months bank statements", status: "pending" }
    ],
    accounts: [
      { type: "Credit Card", number: "5412 **** **** 3311", balance: "R 4,200.00 / R 15,000 limit" },
      { type: "Savings Account", number: "3021 8812 44", balance: "R 12,560.00" }
    ],
    txns: [],
    steps: [
      "Inform customer of all documents required for a limit review",
      "Check that the payslip is recent, legible and within 3 months",
      "Check that the utility bill is recent and shows physical address",
      "Scan and capture all documents securely into the system",
      "Handle all documents in line with POPIA and confidentiality policy",
      "Submit the limit review request and confirm to the customer"
    ],
    actions: [
      { label: "Scan payslip into system", key: "scan_payslip", msg: "Payslip scanned and indexed: EMP-SH-202604. File encrypted and securely stored under customer profile. ✓", type: "success" },
      { label: "Scan utility bill into system", key: "scan_utility", msg: "Utility bill scanned: UB-SH-202604. Address verified against customer profile record. Document accepted. ✓", type: "success" },
      { label: "Submit credit limit review request", key: "submit_review", msg: "Limit review submitted. Reference: CLR-20260423-0055. Decision expected within 3–5 business days. Customer notified by SMS.", type: "info" }
    ],
    tips: "POPIA tip: Under the Protection of Personal Information Act (POPIA), customer documents must be handled, stored and disposed of securely. Never leave documents visible to other customers."
  },
  {
    title: "Scenario 1.5 — Risk management",
    desc: "During a routine withdrawal, you notice the customer's signature on the slip looks different from the one on record.",
    badge: "Fraud Alert", badgeType: "danger",
    customer: { name: "Unknown Customer", age: null, id: "Pending verification", initials: "?", avClass: "av-coral",
      type: "Walk-in", employer: "—", phone: "—", email: "—" },
    docs: [], accounts: [], txns: [], sigs: true,
    steps: [
      "Remain calm and professional — do not alert the customer directly",
      "Request secondary identification (bank card or SA ID)",
      "Carefully compare the signature against the system record",
      "If discrepancy persists, discreetly escalate to the supervisor",
      "Record all observations and actions on the system",
      "Follow the bank's fraud alert and escalation procedure",
      "Communicate calmly with the customer throughout the process"
    ],
    actions: [
      { label: "Request secondary identification", key: "req_id", msg: "Secondary ID requested. Customer produced SA ID — proceeding with signature comparison and verification.", type: "info" },
      { label: "Compare signature on system", key: "compare_sig", msg: "⚠ Signature comparison: MISMATCH detected. Withdrawal slip signature does not match the profile on record.", type: "warn" },
      { label: "Escalate to branch supervisor", key: "escalate_fraud", msg: "Supervisor notified (discreetly). Fraud alert logged: FRD-20260423-0012. Transaction placed on hold pending verification.", type: "danger" },
      { label: "Log incident on compliance system", key: "log_compliance", msg: "Incident fully documented: time, customer description, discrepancy noted. Compliance officer notified. Reference: INC-0012.", type: "success" }
    ],
    tips: "Risk tip: Never accuse a customer of fraud directly. Stay calm, follow standard security procedures, and let the supervisor and compliance team handle escalation. Document everything contemporaneously."
  },
  {
    title: "Scenario 2.1 — Applying listening skills",
    desc: "Mrs. Molefe, a senior citizen, is distressed because her ATM card was swallowed by the machine.",
    badge: "Card Services", badgeType: "",
    customer: { name: "Agnes Molefe", age: 72, id: "5312195678085", initials: "AM", avClass: "av-purple",
      type: "Pensioner", employer: "SASSA", phone: "071 678 9012", email: "—" },
    docs: [],
    accounts: [
      { type: "Savings Account", number: "2019 4477 33", balance: "R 6,820.00" }
    ],
    txns: [
      { desc: "SASSA Pension Grant", date: "01 Apr 2026", amt: "+R 2,090.00", type: "credit" },
      { desc: "ATM Withdrawal Attempt", date: "23 Apr 2026", amt: "R 0.00 (card retained)", type: "debit", flag: true }
    ],
    steps: [
      "Welcome Mrs. Molefe warmly and make her feel at ease",
      "Allow her to explain her concern fully without interruption",
      "Use active listening: maintain eye contact, nod, take notes",
      "Summarise her concern back to her to confirm understanding",
      "Assure her the issue will be resolved through proper procedures",
      "Initiate the card replacement request on the system"
    ],
    actions: [
      { label: "Look up card retention record", key: "card_retention", msg: "Card retention confirmed: ATM #ATM-0043, Standard Bank Road branch, 23 Apr 2026 at 09:17. Card held in secure vault.", type: "info" },
      { label: "Block retained card immediately", key: "block_card", msg: "Card ending 5085 blocked as a precaution. No unauthorised transactions detected since retention. ✓", type: "success" },
      { label: "Initiate card replacement", key: "replace_card", msg: "Replacement card ordered. Delivery to home address within 5–7 business days. Temporary PIN mailer to follow.", type: "success" }
    ],
    tips: "Communication tip: Active listening is critical with elderly and distressed customers. Use their name, speak slowly and clearly, avoid banking jargon, and confirm understanding before proceeding."
  },
  {
    title: "Scenario 2.2 — Diffusing a tense situation",
    desc: "Mr. Nkosi is angry about an unexpected monthly account fee charged to his account.",
    badge: "Complaint", badgeType: "warn",
    customer: { name: "Themba Nkosi", age: 29, id: "9703125678086", initials: "TN", avClass: "av-coral",
      type: "Employed", employer: "Woolworths SA", phone: "079 789 0123", email: "t.nkosi@gmail.com" },
    docs: [],
    accounts: [
      { type: "Cheque Account", number: "4021 6677 89", balance: "R 1,105.00" }
    ],
    txns: [
      { desc: "Monthly Account Fee", date: "20 Apr 2026", amt: "-R 135.00", type: "debit", flag: true },
      { desc: "Takealot Online Purchase", date: "18 Apr 2026", amt: "-R 445.00", type: "debit" },
      { desc: "Salary Credit", date: "25 Mar 2026", amt: "+R 12,000.00", type: "credit" }
    ],
    steps: [
      "Remain calm and use a polite, empathetic tone throughout",
      "Allow the customer to express his frustration fully",
      "Acknowledge the frustration and sincerely validate his concern",
      "Pull up the fee schedule and explain the charge clearly",
      "Offer a solution (e.g., switch to a more suitable account package)",
      "Avoid defensive language and keep the discussion professional",
      "Log the complaint formally and provide a reference number"
    ],
    actions: [
      { label: "Pull up account fee schedule", key: "fee_schedule", msg: "Fee schedule loaded: Cheque Account Standard — R135/month. Customer has been on this package since Jan 2024. Fee is per signed agreement.", type: "info" },
      { label: "Compare alternative account packages", key: "compare_packages", msg: "Alternative identified: Youth Advantage Account (under 35) — R0/month fee, free debit card. Mr. Nkosi qualifies. Potential saving: R135/month.", type: "success" },
      { label: "Log complaint formally on system", key: "log_complaint", msg: "Complaint logged. Reference: CMP-20260423-0204. Category: Fee dispute. Review within 5 business days. Customer will receive SMS update.", type: "info" },
      { label: "Initiate account package change", key: "downgrade", msg: "Package change submitted: Cheque Standard → Youth Advantage. Effective from next billing cycle. No fee charged next month. ✓", type: "success" }
    ],
    tips: "De-escalation tip: Use the CALM technique — Calm yourself, Acknowledge the feeling, Listen actively, Meet a solution. Never argue with a customer about bank policy — focus on finding solutions."
  },
  {
    title: "Scenario 2.3 — Communication skills",
    desc: "Ms. Dube is new to the bank and has difficulty understanding her digital statements.",
    badge: "Digital Support", badgeType: "",
    customer: { name: "Lindiwe Dube", age: 24, id: "0109145678087", initials: "LD", avClass: "av-blue",
      type: "New Customer", employer: "Capsicum Culinary Studio", phone: "072 890 1234", email: "l.dube@email.co.za" },
    docs: [],
    accounts: [
      { type: "Savings Account", number: "3044 1122 66", balance: "R 3,200.00" }
    ],
    txns: [
      { desc: "Opening deposit", date: "15 Apr 2026", amt: "+R 3,200.00", type: "credit" }
    ],
    portal: true,
    steps: [
      "Address Ms. Dube by name and make her feel genuinely welcome",
      "Ask what specifically she finds confusing about the statement",
      "Explain statement sections using simple, everyday language",
      "Demonstrate how to navigate the online banking portal (simulate)",
      "Check for understanding throughout using open-ended questions",
      "Show appreciation for her effort to learn digital banking",
      "Provide the online banking help number for further support"
    ],
    actions: [
      { label: "Open online banking portal (demo mode)", key: "open_portal", msg: "Demo portal launched for Ms. Dube. Walkthrough started: Login → Accounts → Statements → Download PDF. Step-by-step guidance in progress.", type: "info" },
      { label: "Explain debit vs credit entries", key: "explain_entries", msg: "Explained: Debit = money leaving account (shown as −). Credit = money entering account (shown as +). Running balance shown after each transaction.", type: "success" },
      { label: "Send digital banking guide to email", key: "send_guide", msg: "Digital Banking Guide emailed to l.dube@email.co.za. Reference: DBG-042026. Customer encouraged to call the helpline with any further questions.", type: "success" }
    ],
    tips: "Communication tip: Avoid jargon like 'EFT', 'debit order mandate' or 'net balance' with new digital banking customers. Use analogies — describe a statement as a 'diary of your account activity'."
  },
  {
    title: "Scenario 2.4 — Questioning skills",
    desc: "Mr. Petersen calls in to report that his account balance is lower than expected.",
    badge: "Telephone Banking", badgeType: "",
    customer: { name: "Gavin Petersen", age: 45, id: "8101025678088", initials: "GP", avClass: "av-teal",
      type: "Employed", employer: "Cape Winelands Municipality", phone: "082 012 3456", email: "g.petersen@email.co.za" },
    docs: [],
    accounts: [
      { type: "Cheque Account", number: "4077 3344 12", balance: "R 2,180.00" }
    ],
    txns: [
      { desc: "Woolworths Debit Order", date: "20 Apr 2026", amt: "-R 1,200.00", type: "debit" },
      { desc: "Discovery Life Premium", date: "15 Apr 2026", amt: "-R 890.00", type: "debit", flag: true },
      { desc: "Netflix Subscription", date: "12 Apr 2026", amt: "-R 199.00", type: "debit" },
      { desc: "Salary Credit", date: "01 Apr 2026", amt: "+R 21,000.00", type: "credit" }
    ],
    steps: [
      "Greet Mr. Petersen and confirm his identity over the phone",
      "Ask open-ended questions: 'When did you notice the discrepancy?'",
      "Probe for specific details: which date, approximate amount",
      "Access the account and review recent transactions with him",
      "Read out suspicious or unfamiliar transactions for comment",
      "Rephrase his responses to confirm accurate understanding",
      "Record all details on the system before providing feedback or next steps"
    ],
    actions: [
      { label: "Authenticate customer over telephone", key: "phone_auth", msg: "Phone authentication complete: Account number + OTP confirmed. Identity verified. ✓ Proceeding with enquiry.", type: "success" },
      { label: "Flag Discovery Life debit for review", key: "flag_discovery", msg: "Discovery Life debit (R890.00, 15 Apr) flagged. Customer states policy was cancelled in January 2026. Possible unauthorised debit.", type: "warn" },
      { label: "Log account enquiry on system", key: "log_enquiry", msg: "Enquiry logged: ENQ-20260423-0399. Customer disputes Discovery Life debit. Case referred to Debit Order Disputes team. Reference provided to customer.", type: "info" }
    ],
    tips: "Questioning tip: Over the phone, open-ended questions are your most powerful tool. Start broad ('Tell me more about what you noticed') then narrow ('Was this on your cheque or savings account?') to isolate the issue efficiently."
  },
  {
    title: "Scenario 2.5 — Escalation of problems",
    desc: "Ms. Khoza reports that an unauthorised international transfer was made from her account.",
    badge: "URGENT — Fraud", badgeType: "danger",
    customer: { name: "Nobuhle Khoza", age: 33, id: "9305165678089", initials: "NK", avClass: "av-coral",
      type: "Employed", employer: "Telkom SA", phone: "076 123 4567", email: "n.khoza@email.co.za" },
    docs: [],
    accounts: [
      { type: "Cheque Account", number: "4011 5566 78", balance: "R 320.00" }
    ],
    txns: [
      { desc: "INTL Transfer — Dubai AE (UNAUTHORISED)", date: "22 Apr 2026", amt: "-R 45,000.00", type: "debit", flag: true },
      { desc: "Salary Credit", date: "01 Apr 2026", amt: "+R 28,500.00", type: "credit" }
    ],
    steps: [
      "Recognise this immediately as a potential fraud incident",
      "Verify Ms. Khoza's identity immediately and thoroughly",
      "Listen carefully and accurately note all relevant details",
      "Freeze the account to prevent any further losses",
      "Immediately escalate to the fraud / risk department",
      "Provide accurate customer details and case summary when escalating",
      "Inform Ms. Khoza of what has been done and the expected timeframe",
      "Reassure her that the bank will keep her informed throughout"
    ],
    actions: [
      { label: "Verify Ms. Khoza's identity", key: "verify_khoza", msg: "Identity verified: ID …089. Account 4011 5566 78 confirmed. Customer authenticated. ✓ Proceeding with fraud protocol.", type: "success" },
      { label: "Freeze account immediately", key: "freeze_account", msg: "⛔ ACCOUNT FROZEN. Account 4011 5566 78 placed on hold. No further debits or transfers permitted until investigation is complete.", type: "danger" },
      { label: "Escalate to fraud department", key: "escalate_fraud2", msg: "Fraud department notified. Case: FRD-20260423-0088. Unauthorised INTL transfer of R45,000.00 under urgent investigation. Response: 24–48 hrs.", type: "danger" },
      { label: "Log full incident record", key: "log_incident", msg: "Incident fully documented: customer details, transaction record, escalation reference, all communications logged. Compliance officer notified.", type: "info" }
    ],
    tips: "Escalation tip: International fraud cases must be escalated immediately — SARB and SAPS may need to be involved. Never promise a refund. Only confirm the investigation has begun and that the customer will be kept informed."
  }
];