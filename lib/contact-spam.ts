// Filtre anti-spam léger pour le formulaire de contact. Le site s'adresse à
// des propriétaires de chiens francophones : les démarchages commerciaux
// (applications mobiles, SEO…) arrivent presque toujours en anglais ou avec
// un lien. Un visiteur légitime n'est jamais gêné par ces deux règles.

const ENGLISH_WORDS = new Set([
  "the", "and", "you", "your", "we", "our", "is", "are", "for", "to", "of",
  "with", "this", "that", "can", "will", "have", "how", "what", "hi", "hello",
  "regards", "please", "business", "app", "website", "customers", "growth",
  "service", "services", "reply", "email", "best", "idea", "ready", "more",
]);

const FRENCH_WORDS = new Set([
  "le", "la", "les", "de", "des", "du", "un", "une", "et", "est", "pour",
  "vous", "je", "mon", "ma", "mes", "chien", "chiot", "chienne", "bonjour",
  "bonsoir", "merci", "avec", "sur", "dans", "que", "qui", "pas", "suis",
  "ai", "nous", "votre", "vos", "au", "aux", "ce", "cette", "comment",
  "combien", "tarif", "tarifs", "cours", "stage", "svp", "j", "l", "d", "qu",
]);

export type SpamReason = "links" | "language";

export function detectSpam(message: string): SpamReason | null {
  if (/https?:\/\/|www\./i.test(message)) return "links";

  const words = message.toLowerCase().split(/[^a-zà-ÿ]+/).filter(Boolean);
  let english = 0;
  let french = 0;
  for (const word of words) {
    if (FRENCH_WORDS.has(word)) french++;
    else if (ENGLISH_WORDS.has(word)) english++;
  }
  // Aucun mot français et plusieurs mots anglais courants : anglais.
  if (french === 0 && english >= 3) return "language";

  return null;
}
