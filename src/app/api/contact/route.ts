import { NextResponse } from "next/server";
import { CAMPAGNE_RE, CONTACT_LIMITS, CONTACT_MIN_DELAY_MS, EMAIL_RE, PHONE_RE, type ContactField, type ContactResponse } from "@/lib/contact";

/**
 * Reçoit le formulaire de contact et l'envoie par e-mail avec Resend.
 * Variables à définir dans Vercel (Settings > Environment Variables), jamais dans le code :
 * - RESEND_API_KEY : clé d'API Resend (secrète) ;
 * - CONTACT_TO : adresse qui reçoit les demandes ;
 * - CONTACT_FROM : expéditeur sur le domaine vérifié dans Resend, ex. « Site Berlo <formulaire@berlo.fr> ».
 */

const MAX_BODY_BYTES = 10_000;
/** Champs qui ne doivent contenir aucun retour à la ligne (objet du mail, en-têtes). */
const SINGLE_LINE: ContactField[] = ["nom", "entreprise", "metier", "ville", "contact", "site", "campagne"];
/** Caractères interdits dans ces champs : retours à la ligne, caractères de contrôle, séparateurs Unicode, contrôles bidirectionnels. */
const FORBIDDEN_SINGLE_LINE = /[\u0000-\u001f\u007f-\u009f\u2028\u2029\u200e\u200f\u202a-\u202e\u2066-\u2069]/;

/**
 * Limite de débit au mieux : 5 demandes par adresse IP sur 10 minutes, en mémoire de l'instance.
 * Sur Vercel, chaque instance a sa propre mémoire : c'est un frein, pas une garantie.
 * La protection solide est une règle de pare-feu Vercel (voir finition/ACTIONS-MANUELLES.md).
 */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  // Déjà au maximum : refus sans enregistrer de nouvel horodatage (le tableau reste borné).
  if (recent.length >= RATE_MAX) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(k);
  }
  return false;
}

function reply(body: ContactResponse, status = 200) {
  return NextResponse.json(body, { status });
}

/** Requête venue d'une page de ce même site (et non d'un formulaire caché sur un autre site). */
function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

type Parsed = Record<ContactField, string> & { t: number };

/** Validation stricte : objet simple, clés connues, chaînes bornées, aucun retour à la ligne là où il est interdit. */
function parse(raw: unknown): Parsed | null {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const out = { t: 0 } as Parsed;
  for (const key of Object.keys(obj)) {
    if (key !== "t" && !Object.hasOwn(CONTACT_LIMITS, key)) return null;
  }
  for (const key of Object.keys(CONTACT_LIMITS) as ContactField[]) {
    const value = obj[key] ?? "";
    if (typeof value !== "string") return null;
    const v = value.trim();
    if (v.length > CONTACT_LIMITS[key]) return null;
    if (SINGLE_LINE.includes(key) && FORBIDDEN_SINGLE_LINE.test(v)) return null;
    out[key] = v;
  }
  out.t = typeof obj.t === "number" && Number.isFinite(obj.t) ? obj.t : 0;
  return out;
}

export async function POST(req: Request) {
  try {
    if (!sameOrigin(req)) return reply({ error: "invalid" }, 403);
    if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
      return reply({ error: "invalid" }, 415);
    }
    if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return reply({ error: "invalid" }, 413);

    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return reply({ error: "invalid" }, 413);
    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      return reply({ error: "invalid" }, 400);
    }

    const data = parse(json);
    if (!data) return reply({ error: "invalid" }, 400);

    // Robots : champ piège rempli, ou envoi trop rapide. Réponse « ok » pour ne rien leur apprendre.
    if (data.website || data.t < CONTACT_MIN_DELAY_MS) return reply({ ok: true });

    const isEmail = EMAIL_RE.test(data.contact);
    if (!data.nom || !data.contact || (!isEmail && !PHONE_RE.test(data.contact))) {
      return reply({ error: "invalid" }, 400);
    }

    const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "inconnue";
    if (rateLimited(ip)) return reply({ error: "rate_limited" }, 429);

    const key = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO;
    const from = process.env.CONTACT_FROM;
    if (!key || !to || !from) {
      // Essai sur une machine locale : le formulaire répond « envoyé » sans rien envoyer. Sans effet sur Vercel, même si la variable y était mise.
      if (process.env.CONTACT_ESSAI === "1" && !process.env.VERCEL) return reply({ ok: true });
      const missing = [!key && "RESEND_API_KEY", !to && "CONTACT_TO", !from && "CONTACT_FROM"].filter(Boolean).join(", ");
      console.error(`[contact] configuration incomplète, variable(s) manquante(s) : ${missing}`);
      return reply({ error: "not_configured" }, 503);
    }

    // Le formulaire envoie prénom, contact et activité ; les autres champs restent acceptés mais ne sont écrits que s'ils sont remplis.
    const lines: [string, string][] = [
      ["Prénom", data.nom],
      ["Contact", data.contact],
      ["Activité et ville", data.metier],
      ["Entreprise", data.entreprise],
      ["Ville", data.ville],
      ["Site actuel", data.site],
      ["Besoin", data.message],
      // Le nom vient de l'adresse de la page : hors du format prévu, il est ignoré et la demande part quand même.
      ["Origine", CAMPAGNE_RE.test(data.campagne) ? `publicité, campagne « ${data.campagne} »` : "aucune publicité repérée"],
    ];
    const text = lines
      .filter(([k, v]) => v || k === "Activité et ville")
      .map(([k, v]) => `${k} : ${v || "—"}`)
      .join("\n");
    // VERCEL_ENV absent (machine locale, autre hébergeur) : traité comme la production.
    const env = process.env.VERCEL_ENV;
    const prefix = env && env !== "production" ? "[aperçu] " : "";
    const subject = `${prefix}Nouvelle demande : ${data.nom}${data.metier ? ` (${data.metier})` : ""}`;

    const send = (withReplyTo: boolean) =>
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from, to: [to], subject, text, ...(withReplyTo ? { reply_to: data.contact } : {}) }),
        signal: AbortSignal.timeout(8000),
      });
    let res: Response;
    try {
      res = await send(isEmail);
      // Adresse du visiteur refusée par Resend comme « Répondre à » : on renvoie sans elle, la demande n'est jamais perdue.
      if (!res.ok && isEmail && res.status === 422) res = await send(false);
    } catch (e) {
      console.error("[contact] Resend injoignable :", e instanceof Error ? e.name : "erreur inconnue");
      return reply({ error: "send_failed" }, 502);
    }
    if (!res.ok) {
      // Seuls le statut et le type d'erreur sont journalisés : jamais les données du visiteur ni la clé.
      const detail = (await res.json().catch(() => null)) as { name?: unknown } | null;
      console.error(`[contact] envoi Resend refusé, statut ${res.status}`, typeof detail?.name === "string" ? detail.name : "");
      return reply({ error: "send_failed" }, 502);
    }
    return reply({ ok: true });
  } catch (e) {
    console.error("[contact] erreur inattendue :", e instanceof Error ? e.name : "erreur inconnue");
    return reply({ error: "send_failed" }, 500);
  }
}
