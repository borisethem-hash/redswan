"use client";

import { Button } from "@/components/ui/Button";

export function NotFoundPage() {
  return (
    <section
      style={{
        background: "var(--rs-paper)",
        minHeight: "50vh",
        padding: "64px 24px",
      }}
    >
      <div
        className="content-wrap"
        style={{
          maxWidth: "640px",
          textAlign: "center",
        }}
      >
        <h1
          className="serif"
          style={{
            fontSize: "28px",
            marginBottom: "12px",
          }}
        >
          Page not found.
        </h1>
        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.65,
            color: "var(--rs-slate-500)",
            margin: "0 0 24px",
          }}
        >
          The page you are looking for does not exist or has moved.
        </p>
        <Button
          variant="dark"
          href="/"
          style={{
            height: "42px",
            padding: "0 20px",
          }}
        >
          Back to home
        </Button>
      </div>
    </section>
  );
}
