import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  buildAlertEmail,
  decideAlert,
  type DemoRequestRow,
} from "../../supabase/functions/demo-request-alert/logic";

const invoke = vi.fn();
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { functions: { invoke: (...a: unknown[]) => invoke(...a) } },
}));
import { sendDemoRequestAlert } from "@/lib/demoRequestAlert";

const now = new Date("2026-12-20T04:40:00Z");
const row: DemoRequestRow = {
  id: "7b0e7c0e-1111-4222-8333-444455556666",
  name: "Ama Mensah",
  email: "ama@example.com",
  organisation: "Accra Labs",
  use_case: "Agriculture",
  message: "<script>alert(1)</script>\nSecond line",
  source: "marketing_cta",
  submitted_at: "2026-12-20T04:38:05Z",
  alert_sent_at: null,
};

describe("demo request alert rules", () => {
  it("sends for a fresh request that has no alert yet", () => {
    expect(decideAlert(row, now)).toEqual({ send: true });
  });

  it("does not send twice for the same request", () => {
    expect(decideAlert({ ...row, alert_sent_at: "2026-12-20T04:38:10Z" }, now)).toEqual({
      send: false,
      reason: "already_sent",
    });
  });

  it("does not send for a request older than 15 minutes", () => {
    expect(decideAlert({ ...row, submitted_at: "2026-12-20T04:25:01Z" }, now)).toEqual({ send: true });
    expect(decideAlert({ ...row, submitted_at: "2026-12-20T04:24:59Z" }, now)).toEqual({
      send: false,
      reason: "too_old",
    });
  });

  it("does not send for an id that matches no request", () => {
    expect(decideAlert(null, now)).toEqual({ send: false, reason: "not_found" });
  });

  it("builds the subject, lists every field in UTC and replies to the requester", () => {
    const mail = buildAlertEmail(row);
    expect(mail.subject).toBe("New SCORE demo request: Ama Mensah (Accra Labs)");
    expect(mail.replyTo).toBe("ama@example.com");
    for (const part of [
      "Ama Mensah",
      "ama@example.com",
      "Accra Labs",
      "Agriculture",
      "marketing_cta",
      "2026-12-20 04:38:05 UTC",
      "Second line",
    ]) {
      expect(mail.text).toContain(part);
    }
  });

  it("keeps line breaks typed by a visitor out of the subject", () => {
    const mail = buildAlertEmail({ ...row, name: "Eve\r\nBcc: x@evil.test", organisation: null });
    expect(mail.subject).toBe("New SCORE demo request: Eve Bcc: x@evil.test");
  });
});

describe("sendDemoRequestAlert", () => {
  beforeEach(() => { invoke.mockClear(); });

  it("passes only the request id to the backend", async () => {
    invoke.mockResolvedValue({ data: { ok: true }, error: null });
    await sendDemoRequestAlert(row.id);
    expect(invoke).toHaveBeenCalledWith("demo-request-alert", { body: { id: row.id } });
  });

  it("never throws when the backend reports a failure", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    invoke.mockImplementation(() => Promise.resolve({ data: null, error: { message: "boom" } }));
    let outcome: unknown = "pending";
    try {
      outcome = await sendDemoRequestAlert(row.id);
    } catch {
      outcome = "threw";
    }
    expect(outcome).toBeUndefined();
    expect(spy.mock.calls.length).toBe(1);
    spy.mockRestore();
  });

  it("never throws when the request itself fails", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    invoke.mockImplementation(() => Promise.reject(new Error("network down")));
    let outcome: unknown = "pending";
    try {
      outcome = await sendDemoRequestAlert(row.id);
    } catch {
      outcome = "threw";
    }
    expect(outcome).toBeUndefined();
    expect(spy.mock.calls.length).toBe(1);
    spy.mockRestore();
  });
});
