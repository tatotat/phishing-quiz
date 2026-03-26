export const CATEGORIES = {
  EMAIL_SPOOFING:        'Email Spoofing',
  SUSPICIOUS_LINKS:      'Suspicious Links',
  BEC:                   'Business Email Compromise',
  SMISHING:              'Smishing (SMS Phishing)',
  CREDENTIAL_HARVESTING: 'Credential Harvesting',
  MALICIOUS_ATTACHMENTS: 'Malicious Attachments',
  VISHING:               'Vishing (Voice Phishing)',
  SOCIAL_ENGINEERING:    'Social Engineering',
  QR_PHISHING:           'QR Code Phishing',
  PASSWORD_RESET:        'Password Reset Scams',
  OAUTH_ABUSE:           'OAuth & App Permissions',
  DNS_HIJACK:            'DNS & Certificate Attacks',
  HEADER_FORGERY:        'Email Header Forgery',
  HOMOGRAPH:             'Homograph & Unicode Attacks',
  ADVANCED_MALWARE:      'Advanced Malware Delivery',
  SPEAR_PHISHING:        'Spear Phishing',
  SUPPLY_CHAIN:          'Supply Chain Attacks',
  BROWSER_EXPLOIT:       'Browser & Extension Attacks',
  CLOUD_PHISHING:        'Cloud Service Phishing',
  MFA_BYPASS:            'MFA Bypass Techniques',
}

export const ALL_QUESTIONS = [

  // ── Q1 ── Email Spoofing ─────────────────────────────────────────────
  {
    id: 1,
    category: CATEGORIES.EMAIL_SPOOFING,
    icon: '📧',
    scenario: {
      type: 'email',
      from: { display: 'PayPal Security', address: 'security@paypa1.com' },
      subject: '⚠️ Urgent: Your account has been temporarily limited',
      body: [
        'Dear Valued Customer,',
        "We've detected unusual activity and temporarily limited your account access.",
        'Verify your identity within 24 hours to restore full access.',
      ],
      cta: 'Restore My Account Access',
    },
    question: 'What is the primary red flag in this email?',
    options: [
      { id: 'a', text: 'PayPal would never send security emails' },
      { id: 'b', text: "The domain is 'paypa1.com' — the letter 'l' is replaced with the number '1'" },
      { id: 'c', text: 'The email uses urgent language' },
      { id: 'd', text: 'A 24-hour deadline is unrealistic for PayPal' },
    ],
    correct: 'b',
    explanation:
      "The fraudulent domain 'paypa1.com' uses '1' (one) instead of 'l' (lowercase L) — a classic typosquatting technique. Urgency and deadlines are also red flags, but a misspelled sender domain is definitive proof of spoofing. Always expand the sender field to reveal the raw address.",
    tip: 'Click the display name to reveal the full email address before acting on any security message.',
  },

  // ── Q2 ── Suspicious Links ───────────────────────────────────────────
  {
    id: 2,
    category: CATEGORIES.SUSPICIOUS_LINKS,
    icon: '🔗',
    scenario: {
      type: 'link',
      emailSender: 'Amazon Security Team <alerts@amazon.com>',
      emailSubject: 'Action required: Verify your Amazon account',
      hoveredUrl: 'https://amazon.account-security-update.ru/signin/verify?ref=alert',
      linkText: 'Click here to verify your Amazon account',
    },
    question: "You hover over a link in an 'Amazon' security email. Your browser status bar shows this URL. What's the issue?",
    options: [
      { id: 'a', text: "Nothing — the URL contains 'amazon' and 'security'" },
      { id: 'b', text: "HTTPS means it's encrypted but could still be a fake site" },
      { id: 'c', text: "The real domain is 'account-security-update.ru' — 'amazon' is a subdomain prefix designed to deceive" },
      { id: 'd', text: 'The URL is unusually long' },
    ],
    correct: 'c',
    explanation:
      "The real domain is always the segment just before the first '/'. Here that's 'account-security-update.ru'. 'amazon' appears before it as a subdomain. HTTPS only encrypts the connection — it makes no claim about the site's legitimacy or ownership.",
    tip: "Parse URLs right-to-left from the first '/'. The authoritative domain is the last named segment before that slash.",
  },

  // ── Q3 ── BEC ────────────────────────────────────────────────────────
  {
    id: 3,
    category: CATEGORIES.BEC,
    icon: '💼',
    scenario: {
      type: 'email',
      from: { display: 'Sarah Mitchell, CFO', address: 'smitchell@acme-corp.net' },
      subject: 'Urgent wire transfer needed — confidential',
      body: [
        'Hi,',
        "I'm in a board meeting. Please process an urgent wire of $47,500 to a new vendor TODAY before 3 PM.",
        "I'll explain later. Keep this between us — don't mention it to anyone in the office.",
        '- Sarah',
      ],
      cta: null,
    },
    question: 'You handle accounts payable. What should you do?',
    options: [
      { id: 'a', text: "Process it — it's from the CFO and urgent" },
      { id: 'b', text: 'Reply to the email to confirm the details' },
      { id: 'c', text: "Call Sarah on her known number from the company directory — not any number in this email" },
      { id: 'd', text: "Process it but keep it under $50k to avoid reporting requirements" },
    ],
    correct: 'c',
    explanation:
      "This is a Business Email Compromise (BEC) attack. Secrecy, urgency, and a domain mismatch ('acme-corp.net' vs your real company domain) are all red flags. Replying by email is unsafe — the attacker controls that inbox. Always verify wire transfers via phone using a pre-established number.",
    tip: 'Wire transfer requests via email alone are never sufficient authorisation. Require out-of-band phone verification on a number you already have.',
  },

  // ── Q4 ── Smishing ───────────────────────────────────────────────────
  {
    id: 4,
    category: CATEGORIES.SMISHING,
    icon: '📱',
    scenario: {
      type: 'sms',
      sender: 'USPS Alerts',
      messages: [
        {
          text: 'USPS: Your package (#9400111899223172376422) could not be delivered — incomplete address. Update info to avoid return: https://usps-delivery-update.com/redeliver/9831',
          incoming: true,
        },
      ],
    },
    question: "You receive this SMS. You're actually expecting a package. What do you do?",
    options: [
      { id: 'a', text: "Click the link — you don't want it returned" },
      { id: 'b', text: "Reply 'STOP' to opt out" },
      { id: 'c', text: 'Navigate directly to usps.com and track using the number from your original order confirmation' },
      { id: 'd', text: 'Forward to a friend to check' },
    ],
    correct: 'c',
    explanation:
      "'usps-delivery-update.com' is not usps.com. Smishing attacks exploit delivery expectations. The real USPS never sends unsolicited SMS links asking to update delivery addresses. Always use your real tracking number from the original order on the carrier's official site.",
    tip: "Your tracking number is in your original order confirmation. Use that directly on the carrier's official website.",
  },

  // ── Q5 ── Credential Harvesting ──────────────────────────────────────
  {
    id: 5,
    category: CATEGORIES.CREDENTIAL_HARVESTING,
    icon: '🔐',
    scenario: {
      type: 'webpage',
      url: 'https://microsoft365-login.com/signin',
      pageTitle: 'Microsoft 365',
      hasLock: true,
      description: 'Pixel-perfect Microsoft login clone with a valid padlock.',
    },
    question: "You clicked a link from an email and landed on this Microsoft 365 login page. The padlock is shown. Safe to log in?",
    options: [
      { id: 'a', text: "Yes — the padlock confirms it's legitimate" },
      { id: 'b', text: "Yes — it looks exactly like Microsoft" },
      { id: 'c', text: "No — the domain is 'microsoft365-login.com', not 'login.microsoftonline.com'" },
      { id: 'd', text: "Unsure — I'd enter my email but not my password" },
    ],
    correct: 'c',
    explanation:
      "HTTPS padlocks certify only that the connection is encrypted — attackers obtain free SSL certificates easily. The real Microsoft sign-in is at login.microsoftonline.com. These fake pages often proxy credentials to the real site in real time (AiTM), so you may not notice anything wrong after 'logging in'.",
    tip: 'Bookmark official login pages. Never follow email links to login forms — type the address yourself.',
  },

  // ── Q6 ── Malicious Attachments ──────────────────────────────────────
  {
    id: 6,
    category: CATEGORIES.MALICIOUS_ATTACHMENTS,
    icon: '📎',
    scenario: {
      type: 'email',
      from: { display: 'Billing Department', address: 'invoices@quickbooks-billing.net' },
      subject: 'Invoice #INV-2024-8821 — Payment due in 7 days',
      body: [
        'Please find attached the invoice for services rendered last month.',
        'Payment due within 7 days.',
      ],
      attachment: { name: 'Invoice_8821.pdf.exe', size: '2.4 MB' },
    },
    question: 'You receive this unexpected invoice. What is the most critical red flag?',
    options: [
      { id: 'a', text: "'quickbooks-billing.net' is not an official Intuit domain" },
      { id: 'b', text: "'Invoice_8821.pdf.exe' has a double extension — it's an executable masquerading as a PDF" },
      { id: 'c', text: "You don't recognise this invoice" },
      { id: 'd', text: 'The 7-day payment deadline is suspicious' },
    ],
    correct: 'b',
    explanation:
      "The filename ends in '.exe' — Windows hides known extensions by default, so this appears as 'Invoice_8821.pdf'. Opening it executes malware. While the suspicious domain is also a red flag, the double extension is the most dangerous indicator — it's a direct attempt to run code on your machine.",
    tip: "Enable 'Show file extensions' in Windows Explorer. Legitimate PDFs end in .pdf only, never .exe, .js, .vbs, or .scr.",
  },

  // ── Q7 ── Vishing ────────────────────────────────────────────────────
  {
    id: 7,
    category: CATEGORIES.VISHING,
    icon: '📞',
    scenario: {
      type: 'phone',
      callerDisplay: 'IT Helpdesk — Ext. 4821',
      transcript: [
        { speaker: 'Caller', text: "Hi, this is Mike from IT. We've detected suspicious traffic from your machine — it may be compromised." },
        { speaker: 'Caller', text: "I need to remote in right now. Download AnyDesk from the link I'm texting and read me your 9-digit access code." },
      ],
    },
    question: "An unexpected call from what appears to be the IT helpdesk extension. What do you do?",
    options: [
      { id: 'a', text: "Download AnyDesk and share the code — IT needs to act fast" },
      { id: 'b', text: 'Ask for a ticket number via email first' },
      { id: 'c', text: 'Hang up and call IT back using the number in the official company directory' },
      { id: 'd', text: 'Ask the caller to prove identity by reciting your employee ID' },
    ],
    correct: 'c',
    explanation:
      "Caller ID is trivially spoofed. Legitimate IT will never cold-call asking for a remote access code. Sharing an AnyDesk code gives an attacker full live control of your computer. Always hang up and call IT on a verified number from your company's official directory.",
    tip: 'Legitimate IT incidents generate tickets first. A cold call asking for remote access is always a social engineering attempt.',
  },

  // ── Q8 ── Social Engineering ─────────────────────────────────────────
  {
    id: 8,
    category: CATEGORIES.SOCIAL_ENGINEERING,
    icon: '🎭',
    scenario: {
      type: 'linkedin',
      profile: {
        name: 'Jennifer Walsh',
        title: 'IT Compliance Auditor — SecureAudit Partners',
        mutual: '4 mutual connections',
        message: "Hi! I'm conducting an annual security audit for organisations in your sector. Could you confirm which email security gateway your company uses and your approximate headcount? It's for our industry benchmarking report.",
      },
    },
    question: 'A LinkedIn connection asks for your email security gateway name. What do you do?',
    options: [
      { id: 'a', text: "Reply — it's just basic company data for a benchmark" },
      { id: 'b', text: 'Review her profile carefully and reply if she looks legitimate' },
      { id: 'c', text: 'Decline and report to your security team' },
      { id: 'd', text: 'Share headcount but not the gateway name' },
    ],
    correct: 'c',
    explanation:
      "This is reconnaissance. Your email security gateway name is precisely what an attacker needs to craft bypass techniques. LinkedIn profiles can be created in minutes; mutual connections may also be compromised. Any request for IT infrastructure details from an unknown contact is a social engineering attempt.",
    tip: "Treat requests for infrastructure details as security-sensitive regardless of the requester's apparent legitimacy.",
  },

  // ── Q9 ── QR Phishing ────────────────────────────────────────────────
  {
    id: 9,
    category: CATEGORIES.QR_PHISHING,
    icon: '📷',
    scenario: {
      type: 'email',
      from: { display: 'HR Department', address: 'hr-benefits@company-hrportal.org' },
      subject: '2024 Benefits Enrollment — Action Required by Friday',
      body: [
        'Scan the QR code below to access the enrollment portal before Friday.',
        "Note: For security, scan this QR code rather than clicking any links.",
      ],
      hasQR: true,
    },
    question: 'HR sends a benefits email with a QR code. What is the primary concern?',
    options: [
      { id: 'a', text: "Nothing — QR codes are more secure than clickable links" },
      { id: 'b', text: "QR codes hide the destination URL and bypass email security scanners — and 'company-hrportal.org' is suspicious" },
      { id: 'c', text: "Only the deadline is a concern" },
      { id: 'd', text: "Scanning on a personal phone makes it safe" },
    ],
    correct: 'b',
    explanation:
      "QR codes in phishing emails are used precisely because you cannot hover to preview the URL, and they evade many email security filters. 'company-hrportal.org' is almost certainly not your company's real domain. Verify via a trusted HR channel before scanning anything.",
    tip: 'Use a QR scanner app that previews the URL before opening. Your phone camera may show it — read it before tapping.',
  },

  // ── Q10 ── Password Reset ────────────────────────────────────────────
  {
    id: 10,
    category: CATEGORIES.PASSWORD_RESET,
    icon: '🔑',
    scenario: {
      type: 'email',
      from: { display: 'Google Account Team', address: 'no-reply@google-accounts-recovery.com' },
      subject: 'Someone tried to sign in to your Google Account',
      body: [
        'We noticed a sign-in attempt from an unrecognised device in Bucharest, Romania.',
        'If this was not you, your account may be compromised.',
        'This security link expires in 30 minutes.',
      ],
      cta: 'Secure My Account Now',
      urgencyNote: 'Expires in 30 minutes',
    },
    question: "You receive this Google security alert. What is the safest action?",
    options: [
      { id: 'a', text: "Click 'Secure My Account Now' — someone may be in your account" },
      { id: 'b', text: 'Open a new tab and navigate directly to myaccount.google.com' },
      { id: 'c', text: "Reply to the email to confirm it's real" },
      { id: 'd', text: "Forward to Google's abuse team" },
    ],
    correct: 'b',
    explanation:
      "'google-accounts-recovery.com' is not google.com. Real Google security emails come from '@google.com' or '@accounts.google.com'. The 30-minute expiry is a pressure tactic. Navigate directly to the service — real security events appear in your account's security activity log.",
    tip: 'Google, Apple, and Microsoft never require clicking an email link to secure your account. Go directly to the site.',
  },

  // ══ ADVANCED QUESTIONS ════════════════════════════════════════════════

  // ── Q11 ── Email Header Forgery ──────────────────────────────────────
  {
    id: 11,
    category: CATEGORIES.HEADER_FORGERY,
    icon: '🧾',
    scenario: {
      type: 'email',
      from: { display: 'IT Security Team', address: 'security@yourcompany.com' },
      subject: 'Mandatory security patch — install before EOD',
      body: [
        'All staff must install the attached security update before end of business today.',
        'Failure to comply will result in network access revocation.',
        'For support: Reply-To: helpdesk@it-update-portal.net',
      ],
      attachment: { name: 'SecurityPatch_v2.1.exe', size: '3.1 MB' },
    },
    question: "The email appears to come from your own domain. You notice 'Reply-To: helpdesk@it-update-portal.net'. What does this tell you?",
    options: [
      { id: 'a', text: "Nothing unusual — reply-to redirects are standard helpdesk practice" },
      { id: 'b', text: "The From: address is likely spoofed. A Reply-To diverging to an external domain is a header forgery indicator" },
      { id: 'c', text: "The attachment is the only real problem; Reply-To is irrelevant" },
      { id: 'd', text: "IT outsources helpdesk — external reply-to is expected" },
    ],
    correct: 'b',
    explanation:
      "When From: and Reply-To: diverge to different domains, it strongly suggests header forgery. An attacker spoofed your company's From: address (many mail servers still permit this) but set Reply-To: to a domain they control. Checking raw message headers for SPF=fail, DKIM=fail, or a mismatched Return-Path confirms the forgery. Legitimate internal IT will never email an .exe attachment with an external reply-to.",
    tip: "View raw headers (Gmail: 'Show Original', Outlook: 'Message Source'). Look for SPF=fail, DKIM=fail, or Return-Path that doesn't match the From: domain.",
  },

  // ── Q12 ── Homograph Attack ──────────────────────────────────────────
  {
    id: 12,
    category: CATEGORIES.HOMOGRAPH,
    icon: '🔤',
    scenario: {
      type: 'link',
      emailSender: 'Dropbox <no-reply@dropbox.com>',
      emailSubject: 'Someone shared a file with you',
      hoveredUrl: 'https://drοpbox.com/s/abc123/confidential.pdf',
      linkText: 'View shared file',
    },
    question: "The URL shows 'drοpbox.com' — visually identical to Dropbox. Is this the real domain?",
    options: [
      { id: 'a', text: "Yes — it's exactly 'dropbox.com'" },
      { id: 'b', text: "No — the 'ο' is Greek omicron (U+03BF), not Latin 'o'. This is an IDN homograph attack" },
      { id: 'c', text: "Cannot determine from the URL alone" },
      { id: 'd', text: "The HTTPS padlock would reveal if it were fake" },
    ],
    correct: 'b',
    explanation:
      "IDN homograph attacks substitute visually identical Unicode characters for ASCII ones. Here the 'o' in 'dropbox' is replaced with Greek lowercase omicron (ο, U+03BF). Browsers may render these domains in punycode (xn--drpbox-n2a.com) to alert users, but many don't. The HTTPS padlock is valid — attackers obtain legitimate certs for IDN domains. Copy the URL into a punycode decoder to expose it.",
    tip: "Copy suspicious URLs into a punycode decoder or browser address bar. Look for the xn-- prefix that reveals non-ASCII characters.",
  },

  // ── Q13 ── OAuth Abuse ───────────────────────────────────────────────
  {
    id: 13,
    category: CATEGORIES.OAUTH_ABUSE,
    icon: '🔑',
    scenario: {
      type: 'webpage',
      url: 'https://accounts.google.com/o/oauth2/auth?client_id=...',
      pageTitle: 'Sign in with Google',
      hasLock: true,
      description: "A real Google OAuth screen is requesting permissions for 'Google Docs Sync': Read all your email, Send email on your behalf, Access all your Google Drive files.",
    },
    question: "An email link takes you to a real Google OAuth consent screen requesting broad permissions for 'Google Docs Sync'. The URL is genuinely accounts.google.com. Is it safe to approve?",
    options: [
      { id: 'a', text: "Yes — it's on the real Google domain" },
      { id: 'b', text: "Yes — Google OAuth is inherently trustworthy" },
      { id: 'c', text: "No — the requested permissions far exceed what a sync tool needs, and the app identity must be independently verified" },
      { id: 'd', text: "No — legitimate tools never use OAuth" },
    ],
    correct: 'c',
    explanation:
      "This is an OAuth phishing / consent phishing attack. The URL IS legitimately google.com — but the malicious app registered with Google requests excessive permissions. Once approved, the attacker gains persistent API access to your email and Drive without needing your password or MFA ever again. Always scrutinise the requesting app name, publisher, and the exact scopes being requested.",
    tip: "Audit granted OAuth permissions at myaccount.google.com/permissions. Revoke any app with excessive scopes or that you don't recognise.",
  },

  // ── Q14 ── Spear Phishing ────────────────────────────────────────────
  {
    id: 14,
    category: CATEGORIES.SPEAR_PHISHING,
    icon: '🎣',
    scenario: {
      type: 'email',
      from: { display: 'Alex Reyes (GitHub)', address: 'noreply@github.com' },
      subject: '[GitHub] Security alert: new SSH key added to your account',
      body: [
        'Hi jordan.chen,',
        "We noticed a new SSH key was added from IP 185.220.101.45. If this wasn't you, review your SSH keys.",
        "This alert references your recent commit to org/project-alpha from 2 hours ago.",
      ],
      cta: 'Review SSH Keys',
    },
    question: "The email uses your username, a recent commit, and your actual project name. The From: says 'github.com'. What do you do?",
    options: [
      { id: 'a', text: "Click 'Review SSH Keys' — the personalised details confirm it's real" },
      { id: 'b', text: "Open a new tab and go directly to github.com/settings/keys" },
      { id: 'c', text: "Reply asking GitHub to confirm" },
      { id: 'd', text: "Ignore it — attackers can't know your commit details" },
    ],
    correct: 'b',
    explanation:
      "Spear phishing uses OSINT to personalise attacks. Your GitHub username, commit activity, and project names are all publicly visible. The From: domain 'github.com' can be spoofed. The personalisation is designed to erode your scepticism. Always navigate independently to the service regardless of how convincing the email looks.",
    tip: 'The more personalised an urgent email feels, the more suspicious you should be. Navigate independently regardless of apparent legitimacy.',
  },

  // ── Q15 ── MFA Bypass (AiTM) ─────────────────────────────────────────
  {
    id: 15,
    category: CATEGORIES.MFA_BYPASS,
    icon: '🛡',
    scenario: {
      type: 'webpage',
      url: 'https://login.microsoft365-secure.com/signin',
      pageTitle: 'Microsoft 365',
      hasLock: true,
      description: 'You entered credentials and your MFA code. You were redirected to the real Microsoft 365 portal and appear logged in normally.',
    },
    question: "You used a phishing link, entered your password AND MFA code, and landed on the real Microsoft portal. Are you safe?",
    options: [
      { id: 'a', text: "Yes — MFA was required and you completed it" },
      { id: 'b', text: "Yes — you're on the real portal now" },
      { id: 'c', text: "No — an AiTM proxy relayed your credentials and MFA token to Microsoft in real time, and the attacker now holds a valid authenticated session cookie" },
      { id: 'd', text: "Depends on whether TOTP or push MFA was used" },
    ],
    correct: 'c',
    explanation:
      "This is an Adversary-in-the-Middle (AiTM) attack, used by tools like Evilginx2 and Modlishka. The phishing site proxies every request to the real Microsoft server — including your MFA response — capturing the authenticated session cookie. Your MFA was valid, but the attacker now holds that cookie and does not need credentials again. TOTP and SMS MFA are both vulnerable. Only phishing-resistant FIDO2/passkeys bind to the origin domain and stop this attack.",
    tip: 'FIDO2 hardware keys and passkeys are cryptographically bound to the domain — they cannot be relayed by a proxy. Migrate critical accounts to FIDO2.',
  },

  // ── Q16 ── Supply Chain ──────────────────────────────────────────────
  {
    id: 16,
    category: CATEGORIES.SUPPLY_CHAIN,
    icon: '⛓',
    scenario: {
      type: 'email',
      from: { display: 'npm security-bot', address: 'security@npmjs.com' },
      subject: 'Dependency alert: event-stream@3.3.6 contains malicious code',
      body: [
        'The package event-stream@3.3.6 was found to contain a payload targeting bitcoin wallets.',
        "You are not affected if you don't use this package directly — but check your full dependency tree.",
      ],
      cta: null,
    },
    question: "A legitimate-looking npm alert warns about a malicious nested dependency. You check package.json and don't see event-stream. What next?",
    options: [
      { id: 'a', text: "You're safe — it's not in your package.json" },
      { id: 'b', text: "Run 'npm ls event-stream' to check the full dependency tree including nested packages" },
      { id: 'c', text: "Delete node_modules and reinstall" },
      { id: 'd', text: "Malicious npm packages only affect server-side Node.js" },
    ],
    correct: 'b',
    explanation:
      "Supply chain attacks target transitive (nested) dependencies, not just direct ones. The real event-stream incident (2018) injected a payload 4 levels deep. 'npm ls event-stream' or 'npm audit' reveals transitive presence. Browser apps are equally at risk — malicious code can silently exfiltrate tokens and form data from the browser bundle.",
    tip: "Run 'npm audit' and 'npm ls <package>' regularly. Use Socket.dev or Snyk for continuous supply chain monitoring.",
  },

  // ── Q17 ── DNS Hijacking ─────────────────────────────────────────────
  {
    id: 17,
    category: CATEGORIES.DNS_HIJACK,
    icon: '🌐',
    scenario: {
      type: 'webpage',
      url: 'https://yourbank.com/',
      pageTitle: 'YourBank — Online Banking',
      hasLock: true,
      description: "You typed the URL directly. The address bar shows 'https://yourbank.com/' with a padlock. Everything looks normal. The TLS cert is from Let's Encrypt, issued 2 days ago.",
    },
    question: "You typed the URL, the domain is correct, the padlock is shown. A brand-new Let's Encrypt cert is displayed. Should you be concerned?",
    options: [
      { id: 'a', text: "No — HTTPS with a valid cert and correct domain is the gold standard" },
      { id: 'b', text: "No — Let's Encrypt is a trusted CA" },
      { id: 'c', text: "Possibly — a brand-new cert on a bank site is anomalous and may indicate DNS or BGP hijacking where the attacker obtained a DV cert for the real domain" },
      { id: 'd', text: "Yes — always avoid Let's Encrypt on banking sites" },
    ],
    correct: 'c',
    explanation:
      "DNS hijacking and BGP hijacking can redirect traffic for a legitimate domain to an attacker's server. The attacker then obtains a DV (Domain Validated) certificate from CAs like Let's Encrypt, which only verifies DNS control. Your browser shows a valid cert for the correct domain. Anomaly indicators: unexpectedly new cert, different fingerprint than prior visits, or absence from CT logs. Banks typically use long-lived EV or OV certificates.",
    tip: 'Use Certificate Transparency monitors (crt.sh, Facebook CT Monitor) to alert on unexpected new certificates issued for domains you care about.',
  },

  // ── Q18 ── Macro Malware ─────────────────────────────────────────────
  {
    id: 18,
    category: CATEGORIES.ADVANCED_MALWARE,
    icon: '💣',
    scenario: {
      type: 'email',
      from: { display: 'DocuSign', address: 'dse_na4@docusign.net' },
      subject: 'Please DocuSign: Q4 Contract_Final.docm',
      body: [
        'Jordan Chen has sent you a DocuSign document to review and sign.',
        "IMPORTANT: Click 'Enable Editing' then 'Enable Content' to view the protected document.",
      ],
      attachment: { name: 'Q4_Contract_Final.docm', size: '186 KB' },
    },
    question: "A DocuSign-branded email attaches a .docm file and instructs you to 'Enable Content'. What is the attack vector?",
    options: [
      { id: 'a', text: "Nothing — DocuSign uses Word macros for digital signatures" },
      { id: 'b', text: "Enabling macros in a .docm file executes embedded VBA code — the classic macro malware delivery method" },
      { id: 'c', text: "The risk is the .docm extension alone; .docx would be safe" },
      { id: 'd', text: "Only a risk on Windows systems" },
    ],
    correct: 'b',
    explanation:
      ".docm is a macro-enabled Word document. 'Enable Content' disables Protected View, allowing embedded VBA macros to execute arbitrary code. Real DocuSign operates entirely in-browser and never distributes .docm files. Microsoft disabled macro auto-execution from the internet in 2022, but users who manually click 'Enable Content' remain exposed.",
    tip: "Disable macros globally in Office Trust Center settings. Real e-signature platforms (DocuSign, Adobe Sign) never require you to enable macros.",
  },

  // ── Q19 ── Consent Phishing ──────────────────────────────────────────
  {
    id: 19,
    category: CATEGORIES.CLOUD_PHISHING,
    icon: '☁️',
    scenario: {
      type: 'email',
      from: { display: 'Microsoft Teams', address: 'teams@notifications.microsoft.com' },
      subject: 'You have a pending Teams message from an external user',
      body: [
        'James at Contoso Ltd has sent you a Teams message.',
        'Grant access to view the message in Teams.',
      ],
      cta: 'View Message in Teams',
    },
    question: "Clicking the link opens a real Microsoft consent screen requesting 'Read and send email on your behalf' for an app called 'Teams Connector'. Legitimate?",
    options: [
      { id: 'a', text: "Yes — it's a real Microsoft consent screen for a Microsoft product" },
      { id: 'b', text: "No — Teams does not need email read/send permissions. This is consent phishing via a malicious Azure AD app using Microsoft's legitimate OAuth flow" },
      { id: 'c', text: "Yes — external collaboration legitimately requires email access" },
      { id: 'd', text: "Cannot determine without checking the app's client ID" },
    ],
    correct: 'b',
    explanation:
      "Consent phishing registers a malicious Azure AD app and uses Microsoft's own OAuth flow to request permissions. The consent screen IS on microsoft.com — but the requesting app is attacker-controlled. Once granted, attackers have persistent API access to your mailbox and contacts without needing your password. Microsoft Teams has no legitimate need to read or send email.",
    tip: 'Scrutinise every OAuth permission scope. A Teams message notification app has no reason to read or send email. Report suspicious consent prompts to IT.',
  },

  // ── Q20 ── Browser Extension Sideloading ─────────────────────────────
  {
    id: 20,
    category: CATEGORIES.BROWSER_EXPLOIT,
    icon: '🧩',
    scenario: {
      type: 'email',
      from: { display: 'Chrome Web Store', address: 'no-reply@chromewebstore.google.com' },
      subject: 'Action required: Update your Grammarly extension',
      body: [
        "A critical security update for Grammarly is available. Your org's policy disabled auto-updates.",
        'Install the update manually to remain protected.',
      ],
      cta: 'Install Update',
    },
    question: "The link downloads a .crx file and asks you to drag it into chrome://extensions in Developer Mode. What is the risk?",
    options: [
      { id: 'a', text: "Low — it's just a browser extension, not a full executable" },
      { id: 'b', text: "Critical — sideloading via Developer Mode bypasses Chrome's Web Store security, granting the extension full access to all page content, cookies, and credentials" },
      { id: 'c', text: "Only a risk if you allow all permissions during installation" },
      { id: 'd', text: "Safe if the extension name matches a known legitimate tool" },
    ],
    correct: 'b',
    explanation:
      "A malicious extension with 'Read and change all your data on websites you visit' can intercept all keystrokes and form submissions (including passwords), steal session cookies, silently modify banking pages, and exfiltrate data continuously. Enabling Developer Mode to sideload .crx files bypasses Web Store review entirely. Grammarly distributes updates automatically through the Web Store — any request to sideload an update is a red flag.",
    tip: 'Never sideload browser extensions via Developer Mode. All extensions must install exclusively through the official browser Web Store.',
  },

  // ── Q21 ── Callback Phishing (TOAD) ─────────────────────────────────
  {
    id: 21,
    category: CATEGORIES.VISHING,
    icon: '☎️',
    scenario: {
      type: 'email',
      from: { display: 'BestBuy Geek Squad', address: 'billing@geeksquad-support.net' },
      subject: 'Your annual subscription has been renewed — $399.99',
      body: [
        'Your Geek Squad Total Protection Plan has been automatically renewed for $399.99.',
        "If you did not authorise this charge, call our billing team immediately at +1 (888) 555-0147 to cancel.",
      ],
      cta: null,
    },
    question: "You don't recognise this subscription. You call the number. What type of attack is this, and what happens on the call?",
    options: [
      { id: 'a', text: "A billing error — call and dispute it normally" },
      { id: 'b', text: "Callback phishing (TOAD) — the email creates urgency so you call an attacker-controlled number. The 'agent' will convince you to install remote access software." },
      { id: 'c', text: "A smishing attack delivered via email" },
      { id: 'd', text: "Legitimate — Geek Squad does sell auto-renewing plans" },
    ],
    correct: 'b',
    explanation:
      "TOAD (Telephone-Oriented Attack Delivery) attacks contain no malicious links or attachments — they bypass email security entirely. The email triggers a call to an attacker-controlled number. The 'agent' will guide you to install remote access software (AnyDesk, TeamViewer) for a 'refund', then steal banking credentials or deploy ransomware. The number in the email is not Geek Squad's real number.",
    tip: "Never call numbers listed in unexpected billing emails. Look up the company's number independently via their official website or your credit card statement.",
  },

  // ── Q22 ── Pretexting ────────────────────────────────────────────────
  {
    id: 22,
    category: CATEGORIES.SOCIAL_ENGINEERING,
    icon: '🪪',
    scenario: {
      type: 'phone',
      callerDisplay: 'Unknown — +1 (202) 555-0193',
      transcript: [
        { speaker: 'Caller', text: "Hi, this is David from HR. We're updating our emergency contact database and need to verify your identity to complete it." },
        { speaker: 'Caller', text: "Can you confirm your employee ID and the last 4 digits of your national ID? Compliance requires we finish this today." },
      ],
    },
    question: "An unsolicited call from 'HR' asks for your employee ID and partial national ID. What do you do?",
    options: [
      { id: 'a', text: "Provide both — HR legitimately needs this for compliance" },
      { id: 'b', text: "Give only the employee ID, not the ID digits" },
      { id: 'c', text: "Hang up, find HR's official number, call back, and verify whether this initiative exists" },
      { id: 'd', text: "Ask the caller for their employee ID to verify them" },
    ],
    correct: 'c',
    explanation:
      "This is pretexting — fabricating a plausible scenario to extract credentials. Legitimate HR processes do not collect national ID fragments over unsolicited phone calls. The 'compliance deadline' is a pressure tactic. Hanging up and calling back via the official HR number is the only safe response. Asking the caller for their ID is insufficient — they will simply provide a fabricated one.",
    tip: 'Legitimate HR/IT/finance teams never request sensitive identifiers via unsolicited calls. Always verify by calling back on a number you sourced independently.',
  },

  // ── Q23 ── Tracking Pixel ────────────────────────────────────────────
  {
    id: 23,
    category: CATEGORIES.SPEAR_PHISHING,
    icon: '📬',
    scenario: {
      type: 'email',
      from: { display: 'Conference Organiser', address: 'info@securityconf-2024.org' },
      subject: 'Your speaking invitation — Security Summit 2024',
      body: [
        "We'd like to invite you to speak at Security Summit 2024.",
        'Please review and reply — no links or attachments in this email.',
      ],
      cta: null,
    },
    question: "The email has no links or attachments. Is it safe to open?",
    options: [
      { id: 'a', text: "Yes — no links or attachments means no attack surface" },
      { id: 'b', text: "Yes — only plain-text emails embed trackers" },
      { id: 'c', text: "Not necessarily — HTML emails often embed invisible 1×1 pixel trackers that confirm your address is active, your IP, device type, email client, and read time" },
      { id: 'd', text: "No — all unsolicited emails should be deleted unread" },
    ],
    correct: 'c',
    explanation:
      "Tracking pixels are 1×1 invisible images loaded from attacker-controlled servers when you open the HTML email. They reveal: that your address is active, your IP address (and rough geolocation), email client, OS, and time of read. This intelligence is used to craft convincing spear phishing follow-ups. Mitigate by disabling remote image loading in your email client.",
    tip: "Disable 'Load Remote Images' in your email client. ProtonMail, Fastmail, and Tutanota block tracking pixels by default.",
  },

  // ── Q24 ── SIM Swapping ──────────────────────────────────────────────
  {
    id: 24,
    category: CATEGORIES.MFA_BYPASS,
    icon: '📲',
    scenario: {
      type: 'sms',
      sender: 'AT&T',
      messages: [
        { text: "AT&T: Your SIM card has been updated. If you did not request this change, call 611 immediately.", incoming: true },
      ],
    },
    question: "You receive this SMS and shortly after lose all cell service. What likely happened, and what do you do first?",
    options: [
      { id: 'a', text: "It's a network outage — wait it out" },
      { id: 'b', text: "You've likely been SIM-swapped. Call your carrier immediately from a different phone or via Wi-Fi calling to freeze your account." },
      { id: 'c', text: "Reply STOP to re-activate your SIM" },
      { id: 'd', text: "Log into your bank immediately to change your password" },
    ],
    correct: 'b',
    explanation:
      "SIM swapping involves social engineering a carrier into porting your phone number to an attacker's SIM. They now receive all your SMS MFA codes. You notice when you lose cell service. Call your carrier via Wi-Fi calling or a different device, place a SIM lock, then secure accounts using SMS MFA. This is why SMS MFA is considered the weakest MFA factor.",
    tip: 'Set a SIM PIN/lock with your carrier. Migrate from SMS MFA to TOTP apps (Authy, Aegis) or FIDO2 hardware keys.',
  },

  // ── Q25 ── Lookalike Domain ──────────────────────────────────────────
  {
    id: 25,
    category: CATEGORIES.EMAIL_SPOOFING,
    icon: '📨',
    scenario: {
      type: 'email',
      from: { display: 'Accounts Payable', address: 'ap@your-company.co' },
      subject: 'Updated banking details for vendor payments',
      body: [
        "Please update banking details for Vendor XYZ in your payment system immediately.",
        'New IBAN: DE44 5001 0517 5407 3249 31',
        'Effective for all outstanding invoices.',
      ],
      cta: null,
    },
    question: "Your company domain is 'yourcompany.com'. This email arrives from 'your-company.co'. What type of attack is this?",
    options: [
      { id: 'a', text: "A lookalike domain (typosquat) registered to intercept or impersonate internal communications and redirect vendor payments" },
      { id: 'b', text: "A legitimate regional TLD variant of your company domain" },
      { id: 'c', text: "Standard BEC — domain similarity doesn't matter" },
      { id: 'd', text: "Only suspicious if DMARC is not configured" },
    ],
    correct: 'a',
    explanation:
      "Lookalike domains pass SPF/DKIM/DMARC checks for the fake domain because the attacker legitimately controls it — only your real domain's DMARC rejects spoofing of @yourcompany.com. This is invoice/payment fraud: changing banking details to redirect legitimate vendor transfers. Verify any banking detail changes out-of-band by calling the vendor on a number from your existing records.",
    tip: 'Register common typosquats of your own domain defensively. Monitor for new similar-domain registrations using DNSTwist.',
  },

  // ── Q26 ── Watering Hole ─────────────────────────────────────────────
  {
    id: 26,
    category: CATEGORIES.BROWSER_EXPLOIT,
    icon: '🌊',
    scenario: {
      type: 'webpage',
      url: 'https://www.industryforum-security.org/resources',
      pageTitle: 'Industry Security Forum — Resources',
      hasLock: true,
      description: "A legitimate industry forum you visit regularly. No suspicious indicators. An invisible iframe is loading silently in the background.",
    },
    question: "You visit a trusted industry forum you use regularly. No suspicious signs. Should you be concerned about drive-by attacks?",
    options: [
      { id: 'a', text: "No — you trust this site and it uses HTTPS" },
      { id: 'b', text: "No — drive-by downloads only happen on obviously malicious sites" },
      { id: 'c', text: "Yes — watering hole attacks compromise sites frequented by a target group to serve browser exploits to specific visitor profiles" },
      { id: 'd', text: "Only a risk on sites without HTTPS" },
    ],
    correct: 'c',
    explanation:
      "Watering hole attacks compromise a website frequented by the target community (e.g., a security forum), injecting a browser exploit or malicious iframe. Visitors are compromised silently with zero user interaction beyond visiting the page. HTTPS provides no protection against a compromised origin server. Defences: fully-patched browsers and plugins, browser isolation, and threat intelligence feeds flagging compromised sites.",
    tip: 'Keep browsers and all plugins fully patched. Consider browser containerisation (Firefox Multi-Account Containers, Bromite) for higher-risk browsing.',
  },

  // ── Q27 ── AI-Assisted Spear Phishing ────────────────────────────────
  {
    id: 27,
    category: CATEGORIES.SPEAR_PHISHING,
    icon: '🤖',
    scenario: {
      type: 'email',
      from: { display: 'Marcus Webb', address: 'marcus.webb@clientcorp.com' },
      subject: 'Re: Project Alpha — quick question',
      body: [
        'Hi Jordan,',
        "Following up from our call last Tuesday about Phase 2 timelines. I need the AWS access key for staging to run those benchmarks we discussed. Can you drop it here?",
        '— Marcus',
      ],
      cta: null,
    },
    question: "This email references a real client, a real recent call, and a real project. No spelling errors. The request is for AWS staging credentials. What do you do?",
    options: [
      { id: 'a', text: "Reply with the key — the context is accurate and staging is lower risk" },
      { id: 'b', text: "AWS credentials must never be shared via email. Verify out-of-band and share via a secrets manager — this level of personalisation is achievable via AI-assisted OSINT spear phishing" },
      { id: 'c', text: "Check only that the email domain is correct before replying" },
      { id: 'd', text: "Share the key but rotate it after use" },
    ],
    correct: 'b',
    explanation:
      "AI-assisted spear phishing produces grammatically perfect, contextually accurate emails by processing scraped LinkedIn profiles, public calendars, meeting transcripts, and prior communications. The request itself is the clearest red flag: AWS credentials must never be shared via email regardless of who appears to be asking. Share credentials only via a secrets manager (1Password, HashiCorp Vault) with proper access controls. Staging credentials frequently pivot to production.",
    tip: 'Credentials are never shared via email, chat, or any unencrypted channel. Use secrets managers with least-privilege access and audit logs.',
  },

  // ── Q28 ── Subresource Integrity ─────────────────────────────────────
  {
    id: 28,
    category: CATEGORIES.SUPPLY_CHAIN,
    icon: '📦',
    scenario: {
      type: 'email',
      from: { display: 'Dev Team Alert', address: 'alerts@devops-internal.org' },
      subject: "Your site loads jQuery from an unofficial CDN",
      body: [
        "yourdomain.com is loading jQuery from 'cdn.jquery-fast.net' — not an official jQuery CDN.",
        "An unofficial CDN could serve a modified library to harvest all form inputs from your site visitors.",
      ],
      cta: null,
    },
    question: "Your developers load jQuery from an unofficial CDN. What is the security risk and the correct mitigation?",
    options: [
      { id: 'a', text: "No risk — jQuery is open source; all CDNs serve identical code" },
      { id: 'b', text: "A tampered jQuery can intercept all keystrokes and form submissions. Mitigation: add Subresource Integrity (SRI) hash attributes to all externally-loaded scripts" },
      { id: 'c', text: "The only risk is availability — the CDN might go offline" },
      { id: 'd', text: "Switch to the official jQuery CDN — that's sufficient mitigation" },
    ],
    correct: 'b',
    explanation:
      "A tampered jQuery served from any CDN has access to every DOM element, form input, and XHR on the page — it can silently exfiltrate passwords and payment card data. Subresource Integrity (SRI) adds a SHA-256/384/512 hash to the <script integrity='...'> attribute; the browser refuses to execute the script if the hash doesn't match. This protects against compromised CDNs too. Even official CDNs should use SRI.",
    tip: 'Generate SRI hashes at srihash.org and add them to all externally-loaded scripts and stylesheets. Consider self-hosting critical libraries.',
  },

  // ── Q29 ── Credential Stuffing Precursor ─────────────────────────────
  {
    id: 29,
    category: CATEGORIES.CREDENTIAL_HARVESTING,
    icon: '🗄',
    scenario: {
      type: 'email',
      from: { display: 'HaveIBeenPwned', address: 'noreply@haveibeenpwned.net' },
      subject: 'Your password was found in a breach',
      body: [
        'Your email jordan.chen@yourcompany.com appeared in a recent breach.',
        "Your exposed password begins with: P@ssw0...",
        'Click immediately to change your passwords on all affected sites.',
      ],
      cta: 'Change My Passwords Now',
    },
    question: "The email correctly shows the first 5 characters of a password you actually use. It appears to be from HaveIBeenPwned. What is most concerning?",
    options: [
      { id: 'a', text: "Click the link — your password is confirmed compromised and speed matters" },
      { id: 'b', text: "The partial password display is social proof manipulation. Navigate directly to haveibeenpwned.com — the real HIBP never emails partial passwords nor sends unsolicited alerts" },
      { id: 'c', text: "Change the shown password — the link is probably safe since the data is accurate" },
      { id: 'd', text: "The domain is 'haveibeenpwned.net' not '.com' — minor variation, probably fine" },
    ],
    correct: 'b',
    explanation:
      "This attack purchases breach data to prove legitimacy and lower your guard. The real HIBP (haveibeenpwned.com) offers an opt-in notification service but never displays partial passwords in emails and the real domain is .com not .net. This is 'social proof manipulation' — using accurate data to trigger an emotional response that bypasses critical thinking. The partial password being real means that credential IS compromised — change it everywhere, but navigate directly to each site.",
    tip: "The real HIBP is haveibeenpwned.com and never sends unsolicited partial-password emails. If you see a partial password you recognise, that credential is compromised — change it by going directly to each service.",
  },

  // ── Q30 ── USB Drop Attack ───────────────────────────────────────────
  {
    id: 30,
    category: CATEGORIES.SOCIAL_ENGINEERING,
    icon: '💾',
    scenario: {
      type: 'phone',
      callerDisplay: 'Scenario',
      transcript: [
        { speaker: 'Narrator', text: "You find a USB drive in your company car park labelled 'Q4 Salary Review 2024 — CONFIDENTIAL'." },
        { speaker: 'Narrator', text: "You're considering plugging it into your work laptop to find the owner and return it." },
      ],
    },
    question: "You find a USB drive labelled 'CONFIDENTIAL Salary Review' in the company car park. What do you do?",
    options: [
      { id: 'a', text: "Plug it into your work laptop to identify the owner" },
      { id: 'b', text: "Plug it into a personal device — personal devices are lower risk" },
      { id: 'c', text: "Hand it to IT security without plugging it in anywhere" },
      { id: 'd', text: "Plug it in but don't open any files" },
    ],
    correct: 'c',
    explanation:
      "USB drop attacks exploit curiosity. A malicious USB can execute payloads the moment it is inserted — BadUSB firmware emulates a keyboard and types commands within seconds, before any file is opened. 'Plugging in but not opening files' provides no protection. This technique is used in real penetration tests and active threat actor campaigns. Only IT security should handle found storage media using write-blocked forensic equipment.",
    tip: "Treat found USB drives like found needles — do not touch. Hand to IT security immediately.",
  },
]

// ── Helpers ─────────────────────────────────────────────────────────────────

function seededShuffle(array, seed) {
  const arr = [...array]
  let s = seed
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    const j = Math.abs(s) % (i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function hashString(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

/**
 * Returns 10 questions randomly drawn and shuffled from the pool of 30,
 * seeded by sessionId for deterministic ordering per session.
 */
export function getShuffledQuestions(sessionId) {
  const seed = hashString(sessionId)
  const shuffled = seededShuffle(ALL_QUESTIONS, seed)
  return shuffled.slice(0, 10)
}
