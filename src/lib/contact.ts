/**
 * Contrat partagé entre le formulaire de contact (client) et la route /api/contact (serveur).
 * Aucun secret ici : ce fichier part aussi dans le navigateur.
 */

/** Longueur maximale de chaque champ texte du formulaire. */
export const CONTACT_LIMITS = {
  nom: 120,
  entreprise: 120,
  metier: 120,
  ville: 120,
  contact: 160,
  site: 200,
  message: 2000,
  website: 200, // champ piège à robots, invisible
} as const;

export type ContactField = keyof typeof CONTACT_LIMITS;

/** Formats acceptés pour le champ « Téléphone ou e-mail » (mêmes règles côté navigateur et serveur). */
export const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;
export const PHONE_RE = /^[+()0-9 .\-]{8,30}$/;

/** Délai minimal (ms) entre l'affichage du formulaire et l'envoi, en dessous : robot probable. */
export const CONTACT_MIN_DELAY_MS = 3000;

export type ContactError = "invalid" | "not_configured" | "send_failed" | "rate_limited";
export type ContactResponse = { ok: true } | { error: ContactError };

/** Événement envoyé par l'aperçu en direct pour préremplir le formulaire. */
export const PREFILL_EVENT = "berlo:prefill";
export type PrefillDetail = { entreprise?: string; metier?: string; ville?: string };
