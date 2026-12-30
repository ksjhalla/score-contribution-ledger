import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { notifyOwner } from "npm:@lovable.dev/email-js@0.20.1";
import { z } from "npm:zod@3.23.8";
import {
  ALERT_WINDOW_MS,
  MAX_ALERTS_PER_HOUR,
  buildAlertEmail,
  decideAlert,
  type DemoRequestRow,
} from "./logic.ts";

/**
 * Internal alert for new demo requests.
 *
 * The caller passes ONLY a demo_requests row id. Everything in the email is
 * read from that stored row with the service role, and an alert is sent at
 * most once per row, only while the row is fresh. No email is ever sent to
 * the requester.
 *
 * Delivery: until this project has a verified sender domain, Lovable can only
 * deliver an app email to the project owner's Lovable sign-in address
 * (owner notification). DEMO_ALERT_EMAIL is the inbox the alert is meant for;
 * routing to it switches on once a sender domain is verified.
 */
const DEMO_ALERT_EMAIL = Deno.env.get("DEMO_ALERT_EMAIL") ?? "hello@smarterfrontiers.com";

const BodySchema = z.object({ id: z.string().uuid() });

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }
  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
  const { id } = parsed.data;

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  try {
    const { data: row, error: loadError } = await supabase
      .from("demo_requests")
      .select("id,name,email,organisation,use_case,message,source,submitted_at,alert_sent_at")
      .eq("id", id)
      .maybeSingle();
    if (loadError) throw new Error(`load failed: ${loadError.message}`);

    const now = new Date();
    const decision = decideAlert(row as DemoRequestRow | null, now);
    if (decision.send === false) {
      console.log(`[demo-request-alert] skipped ${id}: ${decision.reason}`);
      return json({ ok: true });
    }

    const hourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();
    const { count, error: countError } = await supabase
      .from("demo_requests")
      .select("id", { count: "exact", head: true })
      .gte("alert_sent_at", hourAgo);
    if (countError) throw new Error(`rate check failed: ${countError.message}`);
    if ((count ?? 0) >= MAX_ALERTS_PER_HOUR) {
      console.error(`[demo-request-alert] skipped ${id}: hourly alert cap reached`);
      return json({ ok: true });
    }

    // Claim the row first, so two concurrent calls cannot both send.
    const cutoff = new Date(now.getTime() - ALERT_WINDOW_MS).toISOString();
    const { data: claimed, error: claimError } = await supabase
      .from("demo_requests")
      .update({ alert_sent_at: now.toISOString() })
      .eq("id", id)
      .is("alert_sent_at", null)
      .gte("submitted_at", cutoff)
      .select("id")
      .maybeSingle();
    if (claimError) throw new Error(`claim failed: ${claimError.message}`);
    if (!claimed) {
      console.log(`[demo-request-alert] skipped ${id}: already claimed`);
      return json({ ok: true });
    }

    const { subject, text, replyTo } = buildAlertEmail(row as DemoRequestRow);
    const result = await notifyOwner(
      { subject, text, replyTo },
      { apiKey: Deno.env.get("LOVABLE_API_KEY"), idempotencyKey: `demo-request-${id}` },
    );
    console.log(
      "[demo-request-alert] owner notification",
      JSON.stringify({ id, intendedFor: DEMO_ALERT_EMAIL, result }),
    );

    if (result.sent === false) {
      // Release the claim so the alert is not recorded as sent.
      await supabase.from("demo_requests").update({ alert_sent_at: null }).eq("id", id);
      console.error(`[demo-request-alert] not sent for ${id}: ${result.reason} — ${result.message}`);
      return json({ ok: false }, 502);
    }

    return json({ ok: true });
  } catch (e) {
    console.error(`[demo-request-alert] failed for ${id}:`, e instanceof Error ? e.message : e);
    return json({ ok: false }, 500);
  }
});
