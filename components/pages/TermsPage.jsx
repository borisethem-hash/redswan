"use client";

import Link from "next/link";
import { LegalLayout } from "@/components/pages/LegalPage";

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms of service."
      updated="Updated May 2025 · RedSwan PC, Inc. dba RedSwan Digital Real Estate"
    >
      <p>
        Welcome to the RedSwan website operated by RedSwan PC, Inc. dba RedSwan Digital Real Estate ("RedSwan PC, Inc",
        "we", "our", or "us"). The website is an intermediary technology platform that allows investors to independently
        review and invest in private placement real estate offerings.
      </p>
      <h2>1. Accredited investor verification</h2>
      <p>
        Securities offered through the website are available exclusively to verified accredited investors under Rule 501
        of Regulation D or non U.S. persons under Regulation S. Users represent that they satisfy statutory income
        ($200,000+ individual, $300,000+ joint) or net worth ($1,000,000+ excluding primary residence) standards and
        agree to provide third-party verification.
      </p>
      <h2>2. Securities products and illiquidity risk</h2>
      <p>
        Private market commercial real estate investments involve substantial risk, including illiquidity, transfer
        restrictions, and the potential loss of entire principal. Securities sold via private placements are not
        publicly traded and are subject to mandatory holding periods. RedSwan does not provide tax, legal, or financial
        advisory services to users through the site interface.
      </p>
      <h2>3. Electronic signatures (ESIGN / UETA compliance)</h2>
      <p>
        When registering or executing subscription agreements, users explicitly consent to electronic records and
        digital signature execution in accordance with the Federal Electronic Signatures in Global and National Commerce
        Act (ESIGN) and the Uniform Electronic Transactions Act (UETA).
      </p>
      <h2>4. Governing law and mandatory arbitration</h2>
      <p>
        These terms are governed by the laws of the State of Texas. Any dispute arising out of or related to these terms
        will be settled through binding arbitration administered in Harris County, Texas, under the rules of the Houston
        Arbitration Center. Users waive rights to trial by jury or class action proceedings.
      </p>
      <h2>5. Legal notices and DMCA agent</h2>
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
        RedSwan PC, Inc.
        <br />
        Attn: Legal / DMCA Designated Agent
        <br />
        8121 Broadway Street
        <br />
        Houston, TX 77061
        <br />
        Email: info@redswanpc.com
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
