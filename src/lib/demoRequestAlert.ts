import { supabase } from "@/integrations/supabase/client";

/**
 * Asks the backend to email the internal alert for a demo request that was
 * just saved. Only the row id is sent; the backend reads the content itself.
 *
 * Never throws and never rejects: the alert is best-effort and must not affect
 * the visitor's form submission. Failures are logged to the console.
 */
export const sendDemoRequestAlert = async (id: string): Promise<void> => {
  try {
    const { error } = await supabase.functions.invoke("demo-request-alert", { body: { id } });
    if (error) console.error("Demo request alert failed:", error.message ?? error);
  } catch (e) {
    console.error("Demo request alert failed:", e);
  }
};
