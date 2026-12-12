"use client";

import { useState, useRef, type FormEvent } from "react";
import { regions } from "@/content/coverage";
import { launch, registerInterest } from "@/lib/launch";

export function LaunchForm({ source, onSuccess }: {
  source: "coverage" | "launch-modal";
  onSuccess: () => void;
}) {
  const busy = useRef(false);
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    setState("sending");
    try {
      await registerInterest(event.currentTarget);
      onSuccess();
    } catch {
      setState("error");
      busy.current = false;
    }
  }

  return <form name={launch.name} method="post" action="/__forms.html" onSubmit={submit}
    onInput={event => event.currentTarget.dataset.editing = "true"} className="space-y-4 text-sm">
    <input type="hidden" name="form-name" value={launch.name} />
    <input type="hidden" name="source" value={source} />
    <input type="hidden" name="consent-version" value={launch.version} />
    <input hidden tabIndex={-1} autoComplete="off" name="bot-field" />
    <fieldset disabled={state === "sending"} className="launch-fields grid min-w-0 gap-3 font-semibold sm:grid-cols-2">
      <label>Region<select name="region" autoComplete="address-level1" required defaultValue="">
        <option value="" disabled>Select region</option>
        {regions.map(region => <option key={region}>{region}</option>)}
      </select></label>
      <label>City or town<input name="town" autoComplete="address-level2" required pattern=".*\S.*" title="Enter your city or town" maxLength={100} /></label>
      <label className="sm:col-span-2">Customer category<select name="category" required defaultValue="">
        <option value="" disabled>Select a category</option>
        <option>Individual/Personal</option><option>Student</option><option>Business</option>
      </select></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required pattern=".+@.+\..+" title="Enter an email address like name@example.com" /></label>
      <label>Phone number (optional)<input name="phone" type="tel" autoComplete="tel" pattern="(?=(?:\D*\d){7,15}\D*$)\+?[0-9 \(\)\-]+" title="Use 7 to 15 digits, with an optional country code" /></label>
    </fieldset>
    <label className="flex items-start gap-3"><input type="checkbox" name="consent" value={launch.consent} required disabled={state === "sending"} className="size-5 shrink-0 accent-ink" />{launch.consent}</label>
    <p className="text-xs leading-5 text-charcoal">We use your location and customer category to plan coverage and your contact details to send updates. Registration doesn’t guarantee service in your area.</p>
    {state === "error" && <p role="alert" className="font-semibold text-sender-red">We couldn’t confirm your registration. Check your connection and try again.</p>}
    <button disabled={state === "sending"} className="min-h-12 w-full cursor-pointer rounded-md bg-ink font-bold text-white hover:bg-sender-red disabled:opacity-60">{state === "sending" ? "Submitting…" : "Keep me updated"}</button>
  </form>;
}
