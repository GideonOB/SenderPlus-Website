"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { launch } from "@/lib/launch";
import { LaunchForm } from "./launch-form";

const LaunchContext = createContext({
  registered: false, open: () => {}, complete: () => {},
});

function preference(key: "seen" | "registered" | "dismissed", value?: string) {
  try {
    const storage = key === "seen" ? sessionStorage : localStorage;
    const name = "senderplus:" + key;
    if (value) storage.setItem(name, value);
    return storage.getItem(name);
  } catch {
    return null;
  }
}

export function LaunchButton() {
  const { open, registered } = useContext(LaunchContext);
  return <button type="button" aria-haspopup="dialog" onClick={open}
    className="editorial-link mt-3 inline-flex min-h-11 cursor-pointer items-center text-sm font-bold text-sender-blue underline underline-offset-4">
    {registered ? "Launch updates registered" : "Get launch updates"}
  </button>;
}

function Confirmation() {
  return <div role="status">
    <p className="text-3xl font-bold tracking-tight">You’re on the list!</p>
    <p className="mt-3 leading-7">Thank you for helping shape Sender+’s future. We’ll keep you informed about our launch and service availability in your area.</p>
  </div>;
}

export function CoverageForm() {
  const { registered, complete } = useContext(LaunchContext);
  return registered ? <Confirmation /> : <LaunchForm source="coverage" onSuccess={complete} />;
}

export function LaunchProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const seen = useRef(false);
  const [registered, setRegistered] = useState(false);

  function complete() {
    preference("registered", "1");
    setRegistered(true);
  }

  const open = useCallback(() => {
    const node = dialog.current;
    if (!node || node.open) return;
    seen.current = true;
    preference("seen", "1");
    if (preference("registered")) setRegistered(true);
    node.showModal();
    node.querySelector("article")?.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    function sync() {
      if (preference("registered")) setRegistered(true);
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    if (!launch.automatic || !launch.routes.includes(path) || registered || seen.current) return;
    const timer = window.setTimeout(() => {
      if (seen.current || preference("seen") || preference("registered") ||
          Date.now() - Number(preference("dismissed")) < launch.cooldown ||
          document.hidden || location.hash === "#demand" || document.activeElement?.closest("form,input,textarea,select,[contenteditable]") ||
          document.querySelector('dialog[open], [role="dialog"], [aria-expanded="true"], form[data-editing]')) return;
      open();
    }, launch.delay);
    return () => clearTimeout(timer);
  }, [path, registered, open]);

  function dismiss() {
    preference("dismissed", String(Date.now()));
    dialog.current?.close();
  }

  return <LaunchContext.Provider value={{ registered, open, complete }}>
    {children}
    <dialog ref={dialog} aria-labelledby="launch-title" onCancel={event => { event.preventDefault(); dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
      className="launch-dialog m-auto mb-0 w-[min(36rem,96vw)] rounded-t-xl bg-canvas text-ink shadow-xl backdrop:bg-black/40 sm:mb-auto sm:rounded-xl">
      <div className="flex max-h-[84dvh] flex-col border-t-4 border-sender-blue">
        <header className="flex items-center justify-between px-5 pt-2 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-sender-red">Coming in 2027</p>
          <button type="button" aria-label="Close launch updates" onClick={dismiss} className="-mr-2 size-11 cursor-pointer text-3xl">×</button>
        </header>
        <article className="overflow-y-auto overscroll-contain px-5 py-2 sm:px-8">
          <h2 id="launch-title" className={registered ? "sr-only" : "text-3xl font-bold leading-none tracking-tight sm:text-4xl"}>{registered ? "Launch updates" : "A better way to send is coming."}</h2>
          {registered ? <Confirmation /> : <>
            <p className="my-4 text-sm leading-6">Be among the first to know when Sender+ launches in your area. Help us bring reliable delivery closer to you.</p>
            <LaunchForm source="launch-modal" onSuccess={complete} />
          </>}
        </article>
        <button type="button" onClick={dismiss} className="mx-auto mb-2 min-h-11 cursor-pointer text-sm underline underline-offset-4">{registered ? "Continue browsing" : "No thanks, continue browsing"}</button>
      </div>
    </dialog>
  </LaunchContext.Provider>;
}
