"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site, legal } from "@/lib/site";
import { Logo } from "./Nav";
import { CONTACT_LIMITS as L, EMAIL_RE, PHONE_RE, type ContactError } from "@/lib/contact";
import { campagne } from "@/lib/provenance";

type Status = "idle" | "sending" | "ok" | "error";

export default function Contact() {
  /* Trois champs seulement : le reste se dit pendant l'appel. « metier » reçoit l'activité et la ville. */
  const [v, setV] = useState({ nom: "", contact: "", metier: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [err, setErr] = useState("");
  const shownAt = useRef(0);
  const done = useRef<HTMLParagraphElement>(null), bouton = useRef<HTMLButtonElement>(null), depart = useRef<DOMRect | null>(null), place = useRef<HTMLDivElement>(null);
  /* Ce que montre le message : rien tant que l'animation joue, puis sa dernière image ; le logo si elle n'a pas pu jouer. */
  const [objet, setObjet] = useState<string | null>(null);
  const [invalid, setInvalid] = useState({ nom: false, contact: false });

  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  // Après l'envoi, le focus va sur le message de confirmation : il est lu par les lecteurs d'écran, animation ou non.
  useEffect(() => {
    if (status !== "ok") return;
    done.current?.focus({ preventScroll: true });
    const centrer = () => place.current?.parentElement?.scrollIntoView({ block: "center", behavior: "instant" });
    let actif = true, attente = 0;
    const sans = () => { if (actif) { setObjet("logo"); centrer(); } };
    if (!depart.current || matchMedia("(prefers-reduced-motion: reduce)").matches) sans();
    else
      import("./verre/merci").then((m) => {
        if (!actif) return;
        if (!m.remercier(depart.current!, v.nom, () => place.current, setObjet)) sans();
        else attente = window.setTimeout(centrer, 480); // la page se recale pendant qu'elle est cachée
      }, sans);
    return () => { actif = false; clearTimeout(attente); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- une seule fois, au moment où l'envoi réussit
  }, [status]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const c = v.contact.trim();
    setInvalid({ nom: !v.nom.trim(), contact: !(EMAIL_RE.test(c) || PHONE_RE.test(c)) });
    setStatus("sending");
    import("./verre/merci").then((m) => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) m.preparer(); }, () => {});
    setErr("");
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, campagne, t: Date.now() - shownAt.current }),
      });
      const j: { error?: ContactError } = await r.json().catch(() => ({}));
      if (r.ok) { depart.current = bouton.current?.getBoundingClientRect() ?? null; setStatus("ok"); }
      else {
        setStatus("error");
        setErr(ERRORS[j.error ?? "send_failed"] ?? ERRORS.send_failed);
      }
    } catch {
      setStatus("error");
      setErr("L'envoi a échoué, vérifiez votre connexion.");
    }
  };

  /* Si l'envoi échoue, la demande part quand même : le lien ouvre un e-mail déjà rédigé avec ce que la personne a tapé. */
  const secours = `mailto:${site.contact.email}?subject=${encodeURIComponent("Demande d'appel découverte")}&body=${encodeURIComponent(
    `Bonjour Loïc,\n\nJe souhaite réserver un appel découverte.\n\nPrénom : ${v.nom.trim()}\nTéléphone ou e-mail : ${v.contact.trim()}\nActivité et ville : ${v.metier.trim()}\n`,
  )}`;

  if (status === "ok") {
    const prenom = v.nom.trim().split(/\s+/)[0];
    return (
      <div className="card merci" data-attente={objet ? undefined : ""}>
        {/* eslint-disable-next-line @next/next/no-img-element -- image produite dans la page, pas un fichier */}
        <div ref={place} aria-hidden>{objet === "logo" ? <Logo size={96} /> : objet && <img src={objet} alt="" width={132} height={132} />}</div>
        <p ref={done} tabIndex={-1}>{prenom.length <= 24 ? `Merci ${prenom}, c'est envoyé.` : "Merci, c'est envoyé."}</p>
        <p>Je reviens vers vous très vite pour caler l&apos;appel.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-5 sm:p-7" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Votre prénom" id="c-nom">
          <input id="c-nom" className="field" maxLength={L.nom} value={v.nom} onChange={set("nom")} autoComplete="given-name" required aria-invalid={status === "error" && invalid.nom} aria-describedby="c-erreur" />
        </Field>
        <Field label="Téléphone ou e-mail" id="c-con">
          <input id="c-con" className="field" maxLength={L.contact} value={v.contact} onChange={set("contact")} autoComplete="tel" required aria-invalid={status === "error" && invalid.contact} aria-describedby="c-erreur" />
        </Field>
      </div>
      <Field label="Votre activité et votre ville (facultatif)" id="c-act" className="mt-4">
        <input id="c-act" className="field" maxLength={L.metier} value={v.metier} onChange={set("metier")} placeholder="Ex. : restaurant à Lille" />
      </Field>
      {/* Piège à robots */}
      <input tabIndex={-1} autoComplete="off" className="absolute -left-[9999px]" aria-hidden value={v.website} onChange={set("website")} />
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* aria-disabled plutôt que disabled : le bouton garde le focus clavier pendant l'envoi. */}
        <button ref={bouton} type="submit" className="btn verre" aria-disabled={status === "sending"}>
          {status === "sending" ? "Envoi…" : "Réserver mon appel découverte"}
        </button>
        {site.contact.booking && (
          <a href={site.contact.booking} className="btn btn-ghost" target="_blank" rel="noopener">
            Choisir un créneau<span className="sr-only"> (nouvelle fenêtre)</span>
          </a>
        )}
      </div>
      <p id="c-erreur" aria-live="polite" className="mt-3 min-h-5 text-sm text-[#ff7a7a]">
        {err}
        {status === "error" && !invalid.nom && !invalid.contact && site.contact.email && (
          <>
            {" "}
            Votre message est déjà rédigé, envoyez-le à{" "}
            <a className="underline" href={secours}>
              {site.contact.email}
            </a>
            .
          </>
        )}
      </p>
      <p className="text-xs leading-relaxed text-dim">
        Vos informations servent uniquement à {legal.person} ({site.name}, EI) pour répondre à votre demande et suivre nos échanges. Prénom et moyen de contact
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
  not_configured: "L'envoi n'a pas abouti.",
  invalid: "Vérifiez votre prénom et votre téléphone ou e-mail.",
  rate_limited: "Plusieurs envois d'affilée : réessayez dans quelques minutes.",
  send_failed: "L'envoi n'a pas abouti.",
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
