"use client";

import { useEffect, useState } from "react";
import { useTurnstile } from "@/components/forms/Turnstile";
import { ApiError, submitIntake } from "@/lib/intake";
import { Button } from "@/components/ui/Button";

const EMPTY = { name: "", email: "", phone: "", linkedin: "" };

const FIELDS = [
  { id: "name", label: "Full name", type: "text" },
  { id: "email", label: "Email", type: "email" },
  { id: "phone", label: "Phone number", type: "tel" },
  { id: "linkedin", label: "LinkedIn profile URL", type: "text", placeholder: "https://linkedin.com/in/..." },
];

/**
 * Application modal shared by the careers hub and job detail pages.
 * Submits a `career_application` to /api/intake, which emails the team (lib/mailer.js).
 *
 * @param {{ role: {id:string,title:string}|null, onClose: () => void }} props
 */
export function JobApplyModal({ role, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const turnstile = useTurnstile();

  // Reset the form whenever a different role opens the modal.
  useEffect(() => {
    if (role) {
      setForm(EMPTY);
      setFile(null);
      setDone(false);
      setError("");
    }
  }, [role]);

  if (!role) return null;

  const submit = async () => {
    if (!form.name.trim() || !form.email.includes("@")) {
      setError("Name and a valid email are required.");
      return;
    }
    const tokenError = turnstile.requireToken();
    if (tokenError) {
      setError(tokenError);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await submitIntake(
        "career_application",
        {
          candidate_name: form.name.trim(),
          candidate_email: form.email.trim(),
          candidate_phone: form.phone.trim(),
          linkedin_profile_url: form.linkedin.trim(),
          target_position_id: role.id,
          target_position_title: role.title,
        },
        { file, captchaToken: turnstile.token },
      );
      setDone(true);
    } catch (err) {
      turnstile.reset();
      setError(err instanceof ApiError ? err.message : "Unable to submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Apply for ${role.title}`}
      className="overlay-m"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(15,23,42,.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        overflowY: "auto",
      }}
      onClick={onClose}
    >
      <div
        className="pv-scroll card-pad-m"
        style={{
          background: "#fff",
          borderRadius: "20px",
          maxWidth: "480px",
          width: "100%",
          maxHeight: "calc(100dvh - 48px)",
          overflowY: "auto",
          overscrollBehavior: "contain",
          padding: "32px",
          boxShadow: "var(--shadow-md)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {done ? (
          <div style={{ textAlign: "center", padding: "12px 0" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: "rgba(16,163,74,.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                color: "#10A34A",
                fontSize: "20px",
              }}
            >
              ✓
            </div>
            <h3 className="serif" style={{ fontSize: "20px", margin: "0 0 8px" }}>
              Application received.
            </h3>
            <p style={{ fontSize: "13px", color: "var(--rs-slate-500)", margin: "0 0 20px" }}>
              Thanks for applying to the {role.title} role. The talent team will follow up by email.
            </p>
            <Button variant="light" onClick={onClose} style={{ height: "42px", padding: "0 20px" }}>
              Close
            </Button>
          </div>
        ) : (
          <>
            <div
              className="rs-mono"
              style={{
                fontSize: "10.5px",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--rs-red)",
                marginBottom: "8px",
              }}
            >
              {role.title}
            </div>
            <h3 className="serif" style={{ fontSize: "21px", margin: "0 0 20px" }}>
              Apply for this role.
            </h3>
            {FIELDS.map((f) => (
              <div key={f.id} style={{ marginBottom: "14px" }}>
                <label className="lab" htmlFor={`apply-${f.id}`}>
                  {f.label}
                </label>
                <input
                  id={`apply-${f.id}`}
                  type={f.type}
                  className="fld"
                  placeholder={f.placeholder}
                  value={form[f.id]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [f.id]: e.target.value }))}
                />
              </div>
            ))}
            <div style={{ marginBottom: "22px" }}>
              <label className="lab">Resume / CV</label>
              <label
                style={{
                  display: "block",
                  border: "1.5px dashed #CFD0D4",
                  borderRadius: "10px",
                  padding: "18px",
                  textAlign: "center",
                  background: "var(--rs-paper)",
                  cursor: "pointer",
                }}
              >
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  style={{ display: "none" }}
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
                <span
                  className="rs-mono"
                  style={{ fontSize: "12.5px", color: file ? "var(--rs-ink)" : "var(--rs-slate-500)" }}
                >
                  {file?.name || "Click to attach a file (PDF, DOC)"}
                </span>
              </label>
            </div>
            <div style={{ marginBottom: "16px" }}>{turnstile.field}</div>
            {error && (
              <p style={{ fontSize: "13px", color: "var(--rs-red)", margin: "0 0 12px" }} role="alert">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={() => void submit()}
              disabled={submitting || !turnstile.ready}
              className="pill pill-dark"
              style={{
                width: "100%",
                height: "48px",
                justifyContent: "center",
                fontSize: "13.5px",
                border: "none",
                borderRadius: "999px",
                background: "var(--rs-ink)",
                color: "#fff",
                cursor: submitting ? "not-allowed" : "pointer",
                opacity: submitting ? 0.6 : 1,
              }}
            >
              {submitting ? "Submitting…" : "Submit application"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
