"use client";

import { useState } from "react";
import { submit } from "@/src/app/submit";

export default function SubmissionForm({
  collaborate = false,
}: {
  collaborate?: boolean;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const input =
    "mt-2 block w-full rounded-md border border-slate-400 bg-white p-3 font-normal";

  if (sent)
    return (
      <p
        role="status"
        className="rounded-lg bg-emerald-50 p-6 text-emerald-900"
      >
        Thank you. We received your {collaborate ? "proposal" : "message"}.
      </p>
    );

  return (
    <form
      className="max-w-2xl space-y-5 rounded-lg border border-slate-200 bg-white p-6"
      onSubmit={async (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setPending(true);
        setError("");
        try {
          const result = await submit(data);
          if (result) setError(result);
          else setSent(true);
        } catch {
          setError("Connection lost. We couldn’t confirm delivery.");
        } finally {
          setPending(false);
        }
      }}
    >
      <input
        type="hidden"
        name="kind"
        value={collaborate ? "COLLABORATION" : "CONTACT"}
      />
      <input hidden name="website" autoComplete="off" tabIndex={-1} />
      <label className="block font-medium">
        Name
        <input
          className={input}
          name="name"
          autoComplete="name"
          required
          maxLength={100}
        />
      </label>
      <label className="block font-medium">
        Email
        <input
          className={input}
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
        />
      </label>
      <label className="block font-medium">
        {collaborate
          ? "What would you like to build together? Describe your idea, data or expertise."
          : "How can we help?"}
        <textarea
          className={input}
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
        />
      </label>
      <p className="text-sm text-slate-600">
        We store your details to review and respond to your{" "}
        {collaborate ? "proposal" : "message"}. Please leave out sensitive
        information.
      </p>
      {error && (
        <p role="alert" className="text-red-800">
          {error}
        </p>
      )}
      <button
        disabled={pending}
        className="rounded-md bg-sky-900 px-5 py-3 font-medium text-white disabled:opacity-60"
      >
        {pending
          ? "Sending…"
          : collaborate
            ? "Submit proposal"
            : "Send message"}
      </button>
    </form>
  );
}
