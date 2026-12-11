"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site, legal } from "@/lib/site";
import { CONTACT_LIMITS as L, EMAIL_RE, PHONE_RE, PREFILL_EVENT, type ContactError, type PrefillDetail } from "@/lib/contact";

type Status = "idle" | "sending" | "ok" | "error";

export default function Contact() {
  const [v, setV] = useState({ nom: "", entreprise: "", metier: "", ville: "", contact: "", site: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");
  const shownAt = useRef(0);
  const done = useRef<HTMLParagraphElement>(null);
  const [invalid, setInvalid] = useState({ nom: false, contact: false });

  useEffect(() => {
    shownAt.current = Date.now();
    const on = (e: Event) => {
      const d = (e as CustomEvent<PrefillDetail>).detail || {};
      setV((s) => ({
        ...s,
        entreprise: d.entreprise ?? s.entreprise,
        metier: d.metier ?? s.metier,
        ville: d.ville ?? s.ville,
      }));
    };
    window.addEventListener(PREFILL_EVENT, on);
    return () => window.removeEventListener(PREFILL_EVENT, on);
  }, []);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  // Après l'envoi, le focus va sur le message de confirmation : il est lu par les lecteurs d'écran.
  useEffect(() => {
    if (status === "ok") done.current?.focus();
  }, [status]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const c = v.contact.trim();
    setInvalid({ nom: !v.nom.trim(), contact: !(EMAIL_RE.test(c) || PHONE_RE.test(c)) });
    setStatus("sending");
    setErr("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, t: Date.now() - shownAt.current }),
      });
      const j: { error?: ContactError } = await r.json().catch(() => ({}));
      if (r.ok) setStatus("ok");
      else {
        setStatus("error");
        setErr(ERRORS[j.error ?? "send_failed"] ?? ERRORS.send_failed);
      }
    } catch {
      setStatus("error");
      setErr("L'envoi a échoué, vérifiez votre connexion.");
    }
  };

  if (status === "ok")
    return (
      <div className="card grid min-h-[420px] place-items-center p-8 text-center">
        <div>
          <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full g-1 text-black">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
              <path d="m5 12 5 5 9-10" />
            </svg>
          </div>
          <p ref={done} tabIndex={-1} className="text-2xl font-semibold tracking-tight">Demande bien reçue.</p>
          <p className="mt-2 text-muted">Je reviens vers vous très vite pour caler l&apos;appel.</p>
        </div>
      </div>
    );

  return (
    <form onSubmit={submit} className="card p-5 sm:p-7" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Prénom et nom" id="c-nom">
          <input id="c-nom" className="field" maxLength={L.nom} value={v.nom} onChange={set("nom")} autoComplete="name" required aria-invalid={status === "error" && invalid.nom} aria-describedby="c-erreur" />
        </Field>
        <Field label="Entreprise" id="c-ent">
          <input id="c-ent" className="field" maxLength={L.entreprise} value={v.entreprise} onChange={set("entreprise")} autoComplete="organization" />
        </Field>
        <Field label="Métier" id="c-met">
          <input id="c-met" className="field" maxLength={L.metier} value={v.metier} onChange={set("metier")} placeholder="Restaurant, artisan, coach…" />
        </Field>
        <Field label="Ville" id="c-vil">
          <input id="c-vil" className="field" maxLength={L.ville} value={v.ville} onChange={set("ville")} autoComplete="address-level2" />
        </Field>
        <Field label="Téléphone ou e-mail" id="c-con">
          <input id="c-con" className="field" maxLength={L.contact} value={v.contact} onChange={set("contact")} autoComplete="email" required aria-invalid={status === "error" && invalid.contact} aria-describedby="c-erreur" />
        </Field>
        <Field label="Site actuel (si vous en avez un)" id="c-site">
          <input id="c-site" className="field" maxLength={L.site} value={v.site} onChange={set("site")} inputMode="url" placeholder="www…" />
        </Field>
      </div>
      <Field label="Votre besoin, en deux phrases" id="c-msg" className="mt-4">
        <textarea id="c-msg" className="field min-h-[110px] resize-y" maxLength={L.message} value={v.message} onChange={set("message")} placeholder="Ex. : je veux plus d'appels sur ma ville, mon site actuel date de 2015…" />
      </Field>
      {/* Piège à robots */}
      <input tabIndex={-1} autoComplete="off" className="absolute -left-[9999px]" aria-hidden value={v.website} onChange={set("website")} />
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* aria-disabled plutôt que disabled : le bouton garde le focus clavier pendant l'envoi. */}
        <button type="submit" className="btn btn-primary" aria-disabled={status === "sending"}>
          {status === "sending" ? "Envoi…" : "Réserver mon appel découverte →"}
        </button>
        {site.contact.booking && (
          <a href={site.contact.booking} className="btn btn-ghost" target="_blank" rel="noopener">
            Choisir un créneau<span className="sr-only"> (nouvelle fenêtre)</span>
          </a>
        )}
      </div>
      <p id="c-erreur" aria-live="polite" className="mt-3 min-h-5 text-sm text-[#ff7a7a]">
        {err}
        {status === "error" && site.contact.email && (
          <>
            {" "}
            Écrivez directement à{" "}
            <a className="underline" href={`mailto:${site.contact.email}`}>
              {site.contact.email}
            </a>
            .
          </>
        )}
      </p>
      <p className="text-xs leading-relaxed text-dim">
        Vos informations servent uniquement à {legal.person} ({site.name}, EI) pour répondre à votre demande et suivre nos échanges. Nom et moyen de contact
        obligatoires. Conservation : au plus {legal.retention}. Ni revente, ni prospection. Accès, rectification, suppression :{" "}
        <a className="underline" href={`mailto:${site.contact.email}`}>
          {site.contact.email}
        </a>
        . En savoir plus :{" "}
        <Link className="underline" href="/politique-de-confidentialite">
          politique de confidentialité
        </Link>
        .
      </p>
    </form>
  );
}

const ERRORS: Record<ContactError, string> = {
  not_configured: "Le formulaire n'est pas encore relié à une boîte mail.",
  invalid: "Vérifiez votre nom et votre téléphone ou e-mail.",
  rate_limited: "Plusieurs envois d'affilée : réessayez dans quelques minutes.",
  send_failed: "L'envoi a échoué, réessayez dans un instant.",
};

function Field({ label, id, children, className = "" }: { label: string; id: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}
