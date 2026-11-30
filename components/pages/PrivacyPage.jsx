"use client";

import Link from "next/link";
import { LegalLayout } from "@/components/pages/LegalPage";

export function PrivacyPage() {
  return (
    <LegalLayout title="Privacy policy." updated="Effective date: May 2025 · RedSwan PC, Inc.">
      <p>
        Welcome to www.RedSwan.io, the website owned and operated by RedSwan PC, Inc. ("RedSwan", "we", "our", or "us").
        We are committed to protecting your privacy. This Privacy Policy describes how we collect, use, disclose, and
        process personal information when you visit our website, submit data directly to us, or inquire about or use our
        products and services.
      </p>
      <h2>1. Personal information we collect</h2>
      <p>We collect personal information directly from you and from trusted third-party providers:</p>
      <ul>
        <li>
          <strong>Contact information:</strong>
          {" Name, physical address, phone number, and email address."}
        </li>
        <li>
          <strong>Accreditation and financial data:</strong>
          {
            " Net worth statements, income verification documentation, tax returns, pay stubs, and financial asset records."
          }
        </li>
        <li>
          <strong>Government-issued identification:</strong>
          {
            " Social Security Number (SSN), Tax ID (TIN), passport number, and copies of driver's licenses for KYC / AML compliance."
          }
        </li>
        <li>
          <strong>Digital account data:</strong>
          {" Bank account details and wallet addresses for settlement connectivity."}
        </li>
      </ul>
      <h2>2. Use of personal information</h2>
      <p>
        We use your information to operate our marketplace, perform identity verification, conduct anti-money laundering
        (AML) and know-your-customer (KYC) checks, manage accreditation verification under Reg D 506(c) and Reg S,
        process investment subscriptions, and diagnose technology issues.
      </p>
      <h2>3. Sharing of information</h2>
      <p>We do not sell personal information. Disclosures occur strictly with:</p>
      <ul>
        <li>
          <strong>Broker dealers:</strong>
          {
            " Where offerings are conducted through RedSwan Markets, LLC (a FINRA / SIPC member), disclosures are made to fulfill securities regulations."
          }
        </li>
        <li>
          <strong>Issuers:</strong>
          {
            " Information necessary to execute subscription agreements and maintain beneficial equity cap tables is shared with the property sponsor or issuer."
          }
        </li>
        <li>
          <strong>Service providers:</strong>
          {" Verification providers, hosting infrastructure, and professional accounting or legal counsel."}
        </li>
      </ul>
      <h2>4. Contact information</h2>
      <p>
        {"For questions or data modification requests, contact us at "}
        <a href="mailto:info@redswan.io">info@redswan.io</a>.
      </p>
      <address
        style={{
          fontStyle: "normal",
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          color: "var(--rs-slate-500)",
          background: "var(--rs-paper)",
          padding: "16px 18px",
          borderRadius: "10px",
          border: "1px solid var(--rs-slate-200)",
          lineHeight: 1.7,
        }}
      >
        RedSwan PC Inc.
        <br />
        Attn: Legal, Privacy
        <br />
        4201 Main Street, Suite 203
        <br />
        Houston, TX 77002
      </address>
      <p
        style={{
          marginTop: "24px",
        }}
      >
        <Link href="/" className="navlink">
          ← Back to home
        </Link>
      </p>
    </LegalLayout>
  );
}
