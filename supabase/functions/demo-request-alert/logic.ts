/**
 * Pure rules for the internal "new demo request" alert.
 * No runtime-specific imports, so the same file runs in the edge function
 * and in the project's unit tests.
 */

/** An alert is only sent for a request submitted within this window. */
export const ALERT_WINDOW_MS = 15 * 60 * 1000;

/** Upper bound on alerts per rolling hour, so a bot cannot flood the inbox. */
export const MAX_ALERTS_PER_HOUR = 20;

export type DemoRequestRow = {
  id: string;
  name: string | null;
  email: string;
  organisation: string | null;
  use_case: string | null;
  message: string | null;
  source: string | null;
  submitted_at: string;
  alert_sent_at: string | null;
};

export type AlertDecision =
  | { send: true }
  | { send: false; reason: "not_found" | "already_sent" | "too_old" };

export const decideAlert = (
  row: Pick<DemoRequestRow, "submitted_at" | "alert_sent_at"> | null | undefined,
  now: Date,
): AlertDecision => {
  if (!row) return { send: false, reason: "not_found" };
  if (row.alert_sent_at) return { send: false, reason: "already_sent" };
  const submitted = new Date(row.submitted_at).getTime();
  if (!Number.isFinite(submitted) || now.getTime() - submitted > ALERT_WINDOW_MS) {
    return { send: false, reason: "too_old" };
  }
  return { send: true };
};

// Control characters (incl. line breaks) must never reach a subject line.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001F\u007F]+/g;
// Same, but keeps tab / newline for multi-line body fields.
// eslint-disable-next-line no-control-regex
const CONTROL_KEEP_NEWLINES = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g;

const oneLine = (v: string | null | undefined, max: number) =>
  (v ?? "").replace(CONTROL, " ").replace(/\s+/g, " ").trim().slice(0, max);

const multiLine = (v: string | null | undefined, max: number) =>
  (v ?? "").replace(/\r\n?/g, "\n").replace(CONTROL_KEEP_NEWLINES, "").trim().slice(0, max);

const formatUtc = (iso: string) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "unknown";
  return `${d.toISOString().slice(0, 19).replace("T", " ")} UTC`;
};

/**
 * Builds the alert as plain text. The email is sent text-only (no HTML part),
 * so anything a visitor typed — including markup — is shown literally and is
 * never rendered or executed.
 */
export const buildAlertEmail = (row: DemoRequestRow) => {
  const name = oneLine(row.name, 120) || "Unknown";
  const organisation = oneLine(row.organisation, 120);
  const email = oneLine(row.email, 255);

  const subject = `New SCORE demo request: ${name}${organisation ? ` (${organisation})` : ""}`;

  const text = [
    "A new demo request was submitted on SCORE.",
    "",
    `Name:         ${name}`,
    `Email:        ${email}`,
    `Organisation: ${organisation || "—"}`,
    `Use case:     ${oneLine(row.use_case, 200) || "—"}`,
    `Source:       ${oneLine(row.source, 100) || "—"}`,
    `Submitted:    ${formatUtc(row.submitted_at)}`,
    "",
    "Message:",
    multiLine(row.message, 4000) || "—",
    "",
    "Reply to this email to answer the requester directly.",
  ].join("\n");

  return { subject, text, replyTo: email };
};
