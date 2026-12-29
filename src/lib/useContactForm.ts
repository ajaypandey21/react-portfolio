import { useState, type FormEvent } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

export type ContactStatus = "idle" | "sending" | "sent" | "failed";

/**
 * State and submit handler for the contact form. Posts to the Express
 * server in /server (POST /api/contact), which sends the mail through Resend.
 */
export function useContactForm() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<ContactStatus>("idle");

  const setField = (field: keyof typeof fields, value: string) =>
    setFields((current) => ({ ...current, [field]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      if (!response.ok) throw new Error(`Contact request failed (${response.status})`);
      setStatus("sent");
      setFields({ name: "", email: "", message: "" });
    } catch {
      setStatus("failed");
    }
  };

  return { fields, setField, status, submit };
}
