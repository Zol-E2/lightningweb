"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT, href, type Lang } from "@/lib/i18n";
import { takeDraft } from "@/lib/draft";
import { TURNSTILE_ACTION, TURNSTILE_SITE_KEY } from "@/lib/turnstile";

type Turnstile = {
  render(el: HTMLElement, o: Record<string, string>): string | undefined;
  getResponse(id: string): string | undefined;
  reset(id: string): void;
  remove(id: string): void;
};
const turnstile = () =>
  (window as unknown as { turnstile?: Turnstile }).turnstile;

const NEEDS = [
  { id: "web", hu: "Weboldal", en: "Website" },
  { id: "shop", hu: "Webshop", en: "Online store" },
  { id: "seo", hu: "Google / SEO", en: "Google / SEO" },
  { id: "ads", hu: "Hirdetés", en: "Ads" },
  { id: "social", hu: "Social media", en: "Social media" },
  { id: "care", hu: "Karbantartás", en: "Maintenance" },
];

type Status = "idle" | "sending" | "sent" | "error";

/** Enquiry form. Sends to /api/contact, which emails the enquiry to LightningWeb. */
export default function ContactForm({ lang }: { lang: Lang }) {
  const hu = lang === "hu";
  const L = (h: string, e: string) => (hu ? h : e);
  const msg = useRef<HTMLTextAreaElement>(null);
  const captcha = useRef<HTMLDivElement>(null);
  const planned = useRef<HTMLParagraphElement>(null);
  const widget = useRef<string | undefined>(undefined);
  const [status, setStatus] = useState<Status>("idle");
  /* the spam check could not load, for example because of an ad blocker */
  const [blocked, setBlocked] = useState(false);
  const [problem, setProblem] = useState<{
    field: string;
    text: string;
  } | null>(null);
  const bad = (field: string) =>
    problem?.field === field
      ? { "aria-invalid": true, "aria-describedby": "form-problem" }
      : {};

  /* Message pre-filled from a package button, the calculator or the site checker. */
  useLayoutEffect(() => {
    const d = takeDraft();
    if (d && msg.current) msg.current.value = d.text;
    if (d?.planner && planned.current) planned.current.hidden = false;
  }, []);

  /* Spam protection widget. It gives a one-time token that the server checks. */
  function renderCaptcha() {
    if (!captcha.current || widget.current || !TURNSTILE_SITE_KEY) return;
    widget.current = turnstile()?.render(captcha.current, {
      sitekey: TURNSTILE_SITE_KEY,
      action: TURNSTILE_ACTION,
      language: lang,
      theme: "dark",
      size: "flexible",
    });
  }
  useEffect(
    () => () => {
      if (widget.current) turnstile()?.remove(widget.current);
      widget.current = undefined;
    },
    [],
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    /* says what is wrong and takes the visitor to the field */
    const fail = (field: string, text: string) => {
      setProblem({ field, text });
      form.querySelector<HTMLInputElement>(`[name="${field}"]`)?.focus();
    };
    const email = String(f.get("email") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    if (!String(f.get("name") ?? "").trim())
      return fail(
        "name",
        L("Kérlek, add meg a neved.", "Please enter your name."),
      );
    if (!email && !phone)
      return fail(
        "email",
        L(
          "Adj meg e-mail címet vagy telefonszámot, hogy válaszolni tudjak.",
          "Please give an email or phone number so I can reply.",
        ),
      );
    if (email && !/^\S+@\S+\.\S+$/.test(email))
      return fail(
        "email",
        L(
          "Az e-mail cím nem tűnik helyesnek.",
          "That email address doesn’t look right.",
        ),
      );
    if (!f.get("consent"))
      return fail(
        "consent",
        L(
          "A küldéshez fogadd el az adatkezelési tájékoztatót.",
          "Please accept the privacy policy to send.",
        ),
      );
    if (blocked) return setProblem(null); // its message is already there
    const token = widget.current && turnstile()?.getResponse(widget.current);
    if (TURNSTILE_SITE_KEY && !token)
      return fail(
        "captcha",
        L(
          "Várd meg, amíg a robotellenőrzés befejeződik, majd küldd el újra.",
          "Please wait for the spam check to finish, then send again.",
        ),
      );
    setProblem(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          company: f.get("company"),
          email,
          phone,
          needs: f.getAll("needs"),
          message: f.get("message"),
          website: f.get("website"), // honeypot, must stay empty
          lang,
          token,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
      // A token works only once, so a retry needs a new one.
      if (widget.current) turnstile()?.reset(widget.current);
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <h3>
          {L(
            "Köszönöm, hamarosan jelentkezem!",
            "Thanks, I’ll be in touch soon!",
          )}
        </h3>
        <p>
          {L(
            "72 órán belül válaszolok.",
            "I reply within 72 hours.",
          )}
        </p>
      </div>
    );
  }

  const direct = (
    <>
      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      {", "}
      <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
    </>
  );

  return (
    <form id="lead" onSubmit={onSubmit} noValidate>
      <p className="planned" ref={planned} hidden>
        {L(
          "A tervező összefoglalóját betettem az üzenetbe, nyugodtan átírhatod.",
          "I’ve put the planner’s summary in the message. Feel free to change it.",
        )}
      </p>
      <div className="row2">
        <label className="fl note">
          {L("Név", "Name")}
          <input name="name" autoComplete="name" required {...bad("name")} />
        </label>
        <label className="fl note">
          {L("Cégnév", "Company")}
          <input name="company" autoComplete="organization" />
        </label>
      </div>
      <div className="row2">
        <label className="fl note">
          E-mail
          <input
            name="email"
            type="email"
            autoComplete="email"
            {...bad("email")}
          />
        </label>
        <label className="fl note">
          {L("Telefon", "Phone")}
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <fieldset className="fl note">
        <legend>{L("Miben segíthetek?", "What do you need?")}</legend>
        <div className="chips">
          {NEEDS.map((n, i) => (
            <span key={n.id}>
              <input
                type="checkbox"
                id={`need-${n.id}`}
                name="needs"
                value={n.hu}
                defaultChecked={i === 0}
              />
              <label htmlFor={`need-${n.id}`}>{hu ? n.hu : n.en}</label>
            </span>
          ))}
        </div>
      </fieldset>
      <label className="fl note">
        {L(
          "Mivel foglalkozik a céged? Mit szeretnél?",
          "What does your business do? What do you need?",
        )}
        <textarea name="message" ref={msg} />
      </label>
      {/* Spam trap: hidden from people, bots fill it in. */}
      <label className="hp" aria-hidden="true">
        Website <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="consent">
        <input type="checkbox" name="consent" value="1" {...bad("consent")} />
        <span>
          {L("Elfogadom az ", "I accept the ")}
          {/* in a new tab, so the filled-in form isn't lost */}
          <Link href={href(lang, "privacy")} target="_blank">
            {L("Adatkezelési tájékoztatót", "Privacy Policy")}
          </Link>
          .
        </span>
      </label>
      <div className="captcha" ref={captcha} hidden={blocked} />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={renderCaptcha}
        onError={() => setBlocked(true)}
      />
      {blocked && (
        <p className="form-err" role="alert">
          {L(
            "A robotellenőrzés nem töltődött be, ezért innen most nem tudsz üzenetet küldeni. Kapcsold ki a reklámblokkolót, és töltsd újra az oldalt, vagy érj el közvetlenül: ",
            "The spam check didn’t load, so the form can’t be sent right now. Turn off your ad blocker and reload the page, or reach me directly: ",
          )}
          {direct}
        </p>
      )}
      <div>
        <button
          className="btn btn-volt"
          type="submit"
          disabled={status === "sending"}
        >
          {status === "sending"
            ? L("Küldés…", "Sending…")
            : L("Üzenet küldése", "Send message")}
        </button>
      </div>
      {problem && (
        <p className="form-err" role="alert" id="form-problem">
          {problem.text}
        </p>
      )}
      {status === "error" && (
        <p className="form-err" role="alert">
          {L(
            "Nem sikerült elküldeni. Próbáld újra, vagy érj el közvetlenül: ",
            "Sending failed. Please try again or reach me directly: ",
          )}
          {direct}
        </p>
      )}
    </form>
  );
}
