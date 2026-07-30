/**
 * Seed script: populates the document_chunks table with fictional Acme Corp
 * policy documents, generates embeddings via OpenAI, and inserts them.
 *
 * Usage: bun run src/seed-assistant.ts
 *
 * Idempotent — skips if chunks already exist (run `DELETE FROM document_chunks`
 * manually if you need to re-seed).
 */

import OpenAI from "openai";
import { initSchema, insertChunk, countChunks } from "./db.js";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const DATABASE_URL = process.env.DATABASE_URL;

if (!OPENAI_API_KEY) {
  console.error("OPENAI_API_KEY is not set. Aborting.");
  process.exit(1);
}
if (!DATABASE_URL) {
  console.error("DATABASE_URL is not set. Aborting.");
  process.exit(1);
}

// ── Document definitions ──

interface DocChunk {
  document_name: string;
  section: string;
  content: string;
}

const documents: DocChunk[] = [
  // ── 1. Returns & Refunds Policy ──
  {
    document_name: "Returns & Refunds Policy",
    section: "Overview & Eligibility",
    content:
      "Acme Corp is committed to customer satisfaction. Our returns and refunds policy covers all hardware products purchased directly from Acme Corp or through authorized resellers. Customers may return eligible items within 30 calendar days of delivery for a full refund to the original payment method. To qualify, products must be in like-new condition with all original packaging, accessories, and manuals included. Digital products (software licenses, subscriptions, and downloadable content) are non-refundable once the license key has been activated or the download has been initiated, unless otherwise required by applicable law. Custom-configured hardware orders may be subject to a 15% restocking fee at our discretion. Return shipping is free for defective or incorrectly shipped items; for change-of-mind returns, the customer is responsible for return shipping costs.",
  },
  {
    document_name: "Returns & Refunds Policy",
    section: "Return Process & Timelines",
    content:
      "To initiate a return, customers must submit a request through the Acme Corp Support Portal or contact our customer success team at returns@acmecorp.com. Once the request is approved, a Return Merchandise Authorization (RMA) number will be issued within 1–2 business days. The RMA number must be clearly written on the outside of the return package. Upon receipt at our fulfillment center, items are inspected within 3–5 business days. Approved refunds are processed within 5–10 business days to the original payment method. Refunds for orders paid via bank transfer or check may take up to 15 business days. Store credit is available as an alternative and is typically issued within 24 hours of inspection approval. International returns may incur additional processing time due to customs clearance, typically adding 5–7 business days to the overall timeline.",
  },
  {
    document_name: "Returns & Refunds Policy",
    section: "Exceptions & Warranty Claims",
    content:
      "Certain product categories are excluded from the standard 30-day return window: consumable supplies (toner, ink, batteries), opened software media, and clearance or final-sale items marked as non-returnable. For defective products beyond the 30-day return window, Acme Corp provides a one-year limited warranty covering manufacturing defects in materials and workmanship. Warranty claims are handled separately from returns and may result in repair, replacement, or prorated refund at Acme Corp's discretion. Extended warranty plans are available for purchase within 60 days of product delivery and extend coverage to two or three years with optional accidental damage protection. All warranty claims require proof of purchase and the product serial number. On-site service is available for Enterprise plan customers with qualifying hardware within 50 miles of a major metropolitan area.",
  },

  // ── 2. Security & 2FA Setup Guide ──
  {
    document_name: "Security & 2FA Setup Guide",
    section: "Enabling Two-Factor Authentication",
    content:
      "Acme Corp takes account security seriously. All users are strongly encouraged to enable Two-Factor Authentication (2FA) to add an extra layer of protection beyond their password. To enable 2FA, log into your Acme Corp dashboard and navigate to Settings → Security → Two-Factor Authentication. Click the 'Enable 2FA' button and follow the on-screen prompts. You will be presented with a QR code — scan this using any TOTP-compatible authenticator application such as Google Authenticator, Authy, Microsoft Authenticator, or 1Password. After scanning, enter the six-digit verification code displayed in your authenticator app to confirm setup. Once confirmed, 2FA is active immediately for all future login sessions. We also recommend generating and securely storing the ten backup codes provided during setup; these can be used if you lose access to your authenticator device.",
  },
  {
    document_name: "Security & 2FA Setup Guide",
    section: "Managing 2FA & Recovery Options",
    content:
      "After enabling 2FA, you can manage your settings from the Security dashboard at any time. Options include regenerating backup codes (which invalidates previous codes), changing your authenticator app by disabling and re-enabling 2FA, and adding a backup phone number for SMS-based recovery. SMS recovery is available as a secondary method but is less secure than TOTP apps; we recommend using it only as a fallback. If you lose access to both your authenticator app and backup codes, account recovery requires contacting Acme Corp Support with government-issued identification and answering security verification questions. Recovery may take 1–3 business days. Enterprise plan administrators can enforce mandatory 2FA for all users in their organization via the Admin Panel → Security Policies, with options to require hardware security keys (FIDO2/WebAuthn) such as YubiKey for high-risk roles.",
  },
  {
    document_name: "Security & 2FA Setup Guide",
    section: "Security Best Practices",
    content:
      "Beyond 2FA, Acme Corp recommends the following security practices for all users: use a unique, strong password of at least 16 characters stored in a reputable password manager; never share login credentials or API keys via email, chat, or unencrypted channels; regularly review active sessions under Settings → Security → Active Sessions and terminate any unrecognized sessions immediately; enable login notifications to receive email alerts for new sign-ins from unrecognized devices or locations; rotate API keys every 90 days and use fine-grained access scopes to limit key permissions. Acme Corp's platform is SOC 2 Type II certified, encrypts all data at rest using AES-256, and encrypts data in transit using TLS 1.3. Our infrastructure undergoes quarterly penetration testing by independent security firms, and we maintain a public vulnerability disclosure program at security.acmecorp.com.",
  },

  // ── 3. Enterprise Features Overview ──
  {
    document_name: "Enterprise Features Overview",
    section: "Platform & Administration",
    content:
      "The Acme Corp Enterprise plan is designed for organizations with 100+ users who require advanced administration, security, and integration capabilities. Key platform features include: unlimited user seats with role-based access control (RBAC) supporting custom roles and permission sets; Single Sign-On (SSO) integration with SAML 2.0, OpenID Connect, and major identity providers including Okta, Azure AD, OneLogin, and Ping Identity; System for Cross-domain Identity Management (SCIM) for automated user provisioning and de-provisioning; a dedicated account manager assigned to your organization with quarterly business reviews; and a 99.99% uptime Service Level Agreement with financial credits for any downtime exceeding the threshold. Enterprise customers also receive priority routing in our support queue with a guaranteed 15-minute first response time for Severity 1 (critical) issues, 24/7/365.",
  },
  {
    document_name: "Enterprise Features Overview",
    section: "Security, Compliance & Customisation",
    content:
      "Enterprise plan security features include: advanced audit logging with immutable, tamper-proof logs retained for up to 7 years; IP allowlisting to restrict platform access to authorized networks; custom Data Loss Prevention (DLP) policies to detect and block sensitive data exfiltration; bring-your-own-key (BYOK) encryption for organizations that require full control over their encryption keys; and private cloud deployment options for regulated industries (available as an add-on with minimum annual commitment). Compliance certifications include SOC 2 Type II, ISO 27001, HIPAA (with signed Business Associate Agreement), and GDPR compliance with data residency options in the US, EU, UK, Canada, and Australia. Custom API rate limits, webhook endpoints (up to 500), and a dedicated sandbox environment for testing integrations are also included. Enterprise pricing starts at $2,500/month with annual billing; volume discounts are available for organizations with over 500 seats.",
  },

  // ── 4. Salesforce CRM Integration Guide ──
  {
    document_name: "Salesforce CRM Integration Guide",
    section: "Setup & Authentication",
    content:
      "Acme Corp provides a native, bi-directional integration with Salesforce CRM that synchronizes contacts, accounts, opportunities, cases, and custom objects in near real-time. To begin setup, log into your Acme Corp dashboard and navigate to Integrations → CRM → Salesforce. Click 'Connect to Salesforce' and you will be redirected to the Salesforce OAuth authorization page. Log in with your Salesforce administrator credentials and approve the requested permission scopes. Acme Corp requires access to standard and custom objects, API access, and the ability to perform upsert operations. Once authorized, you will be returned to the Acme Corp dashboard where you can configure sync settings. The integration uses Salesforce's REST API and supports both production and sandbox environments. API usage is optimized to stay within your organization's Salesforce API limits, with automatic backoff and retry logic for rate-limited requests.",
  },
  {
    document_name: "Salesforce CRM Integration Guide",
    section: "Field Mapping & Sync Configuration",
    content:
      "After authentication, the Field Mapping dashboard lets you define how Acme Corp data maps to Salesforce objects. Standard mappings are pre-configured for Contacts (name, email, phone, title, account), Accounts (company name, industry, website, employee count), and Opportunities (deal name, stage, amount, close date). You can create custom field mappings by selecting source and target fields from dropdown menus populated by your Salesforce schema. Supported field types include text, number, date, picklist, boolean, and lookup relationships. Sync direction can be set per object: bi-directional (changes in either system propagate to the other), Acme→Salesforce only, or Salesforce→Acme only. Conflict resolution rules can be configured to prefer 'last modified wins', 'Acme Corp always wins', or 'Salesforce always wins'. A sync preview tool lets you test mappings with sample records before activating them in production.",
  },
  {
    document_name: "Salesforce CRM Integration Guide",
    section: "Monitoring & Troubleshooting",
    content:
      "The Integration Health Dashboard provides real-time visibility into sync status, including total records synced, pending items, and errors. Each sync run is logged with a detailed transaction record showing which records were created, updated, or skipped. Common integration issues and their resolutions: authentication token expiration (re-authorize from the Integrations page; tokens auto-refresh but may require manual intervention after Salesforce password changes); field mapping errors (check that required fields in Salesforce are populated and that picklist values match between systems); API limit exceeded (reduce sync frequency or scope, or purchase additional Salesforce API capacity); duplicate records (use the deduplication rules engine to define matching criteria and merge behavior). The integration also supports webhook notifications for sync failures, which can be configured to alert specific email addresses or Slack channels. Enterprise customers can request a dedicated integration engineer for initial setup assistance, included in the onboarding package.",
  },

  // ── 5. Employee Onboarding Handbook ──
  {
    document_name: "Employee Onboarding Handbook",
    section: "Pre-Boarding & First Day",
    content:
      "Welcome to Acme Corp! The onboarding process begins the moment you accept your offer. Within 48 hours of signing, you will receive a welcome email with instructions to complete your profile in our HR system (BambooHR), including personal details, tax withholding forms, direct deposit information, and emergency contacts. Your IT equipment — laptop, monitor, keyboard, mouse, and any role-specific peripherals — will be configured and shipped to arrive at least one business day before your start date. On your first day, you will attend a 9:00 AM virtual welcome session with the People Operations team covering company history, mission, values, and organizational structure. By 10:30 AM, your manager will meet you for a one-on-one to review your 30-60-90 day plan, team structure, and initial projects. The afternoon includes IT onboarding: setting up your laptop, configuring 2FA, joining relevant Slack channels, and accessing core tools (Gmail, Google Drive, Notion, GitHub, and the Acme Corp internal dashboard).",
  },
  {
    document_name: "Employee Onboarding Handbook",
    section: "First Week & Training",
    content:
      "During your first week, you will complete a series of role-specific training modules hosted on our Learning Management System (LMS). All new hires complete foundational courses on: information security and data privacy (mandatory, must be completed within 5 business days), diversity and inclusion, and our code of conduct. Role-specific tracks include: Engineering (system architecture overview, CI/CD pipeline walkthrough, code review practices, on-call procedures), Sales (CRM training, product demo certification, pricing and discounting guidelines, competitive landscape), Customer Success (product deep-dive, support ticket workflow, escalation paths, customer health scoring), and Marketing (brand guidelines, content management system training, campaign analytics, social media policy). You will also schedule introductory 20-minute coffee chats with key cross-functional partners identified by your manager. By Friday of your first week, you should have: completed all mandatory training, set up your development or operational environment, shipped one small task to production (engineering) or completed one customer-facing activity (GTM roles), and scheduled all introductory meetings.",
  },
  {
    document_name: "Employee Onboarding Handbook",
    section: "Benefits, Culture & Ongoing Development",
    content:
      "Acme Corp offers a comprehensive benefits package effective on your first day of employment. Health benefits include: medical (PPO and HDHP with HSA options), dental, and vision insurance with 80% employer premium coverage for employees and 60% for dependents. Additional benefits: 401(k) with 4% company match (immediate vesting), unlimited PTO (with a recommended minimum of 15 days per year), 12 weeks of fully paid parental leave for all parents (birth, adoption, or foster placement), $1,000 annual learning and development stipend, $500 home office setup budget (one-time), and a $100 monthly wellness reimbursement. Our culture is built on transparency (weekly all-hands, open financials), ownership (every employee has equity via stock options with a 4-year vest and 1-year cliff), and continuous improvement (bi-annual performance reviews with 360-degree feedback, monthly manager 1:1s, and a formal career ladder with defined competencies for each level). Employee Resource Groups (ERGs) include Women at Acme, Acme Proud (LGBTQ+), Black at Acme, and Parents at Acme — all ERGs receive a quarterly budget for events and programming.",
  },
];

// ── Main ──

async function main() {
  console.log("Initializing database schema...");
  await initSchema();

  const existing = await countChunks();
  if (existing > 0) {
    console.log(
      `Found ${existing} existing chunks. Seed already run — skipping.`
    );
    console.log(
      "To re-seed, run: DELETE FROM document_chunks; then re-run this script."
    );
    process.exit(0);
  }

  console.log(`Seeding ${documents.length} document chunks...`);
  const openai = new OpenAI({ apiKey: OPENAI_API_KEY });

  for (let i = 0; i < documents.length; i++) {
    const chunk = documents[i];
    console.log(
      `  [${i + 1}/${documents.length}] Embedding: ${chunk.document_name} — ${chunk.section}...`
    );

    try {
      const response = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: chunk.content,
        encoding_format: "float",
      });
      const embedding = response.data[0].embedding;

      await insertChunk(
        chunk.document_name,
        chunk.section,
        chunk.content,
        embedding
      );
      console.log(`    ✓ Inserted (${embedding.length} dimensions)`);
    } catch (err: any) {
      console.error(`    ✗ Failed: ${err.message || err}`);
      // Continue with remaining chunks
    }

    // Small delay to avoid rate limits
    if (i < documents.length - 1) {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  const finalCount = await countChunks();
  console.log(`\nDone. ${finalCount} chunks now in document_chunks.`);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
