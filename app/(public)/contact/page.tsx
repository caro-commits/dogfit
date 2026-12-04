import { Container } from "@/components/container";
import { SubmitButton } from "@/components/submit-button";
import { dogfitContact } from "@/lib/placeholder-data";
import { submitContactMessage } from "./actions";

export const metadata = {
  title: "Contact",
  description:
    "Une question sur le coaching fitness canin ? Contactez-moi pour démarrer un suivi personnalisé avec votre chien.",
  alternates: { canonical: "/contact" },
};

const statusMessages: Record<string, { text: string; tone: string }> = {
  success: {
    text: "Merci, votre message a bien été envoyé ! Je vous répondrai rapidement.",
    tone: "bg-brand-turquoise-light text-brand-turquoise-dark",
  },
  error: {
    text: "Une erreur est survenue, merci de réessayer ou de renseigner tous les champs.",
    tone: "bg-red-50 text-red-700",
  },
  links: {
    text: "Pour limiter le spam, les liens (http://, www.) ne sont pas acceptés dans le message. Merci de les retirer et de réessayer.",
    tone: "bg-amber-50 text-amber-800",
  },
  language: {
    text: `Ce formulaire est réservé aux messages rédigés en français. Pour toute autre langue, écrivez directement à ${dogfitContact.email}. / This form only accepts messages written in French; for other languages please email ${dogfitContact.email}.`,
    tone: "bg-amber-50 text-amber-800",
  },
  unavailable: {
    text: `Le formulaire n'est pas encore actif — écrivez-nous directement à ${dogfitContact.email} en attendant.`,
    tone: "bg-amber-50 text-amber-800",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const feedback = status ? statusMessages[status] : undefined;

  return (
    <Container className="py-16">
      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-turquoise-dark">
            Contact
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-brand-brown sm:text-4xl">
            Une question ? Écrivez-moi
          </h1>
          <p className="mt-4 max-w-xl text-brand-brown/70">
            Que ce soit pour choisir le bon programme ou pour toute question
            sur le suivi de votre chien, n&apos;hésitez pas à laisser un
            message.
          </p>

          {feedback && (
            <div className={`mt-6 max-w-xl rounded-xl px-4 py-3 text-sm ${feedback.tone}`}>
              {feedback.text}
            </div>
          )}
        </div>

        <div className="h-fit rounded-2xl bg-brand-cream-dark p-6">
          <p className="text-sm font-semibold text-brand-brown">
            {dogfitContact.name}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-brand-brown/70">
            <li>
              <a
                href={`mailto:${dogfitContact.email}`}
                className="hover:text-brand-turquoise-dark"
              >
                {dogfitContact.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${dogfitContact.phone.replace(/\s/g, "")}`}
                className="hover:text-brand-turquoise-dark"
              >
                {dogfitContact.phone}
              </a>
            </li>
            <li>
              <a
                href={dogfitContact.facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-turquoise-dark"
              >
                Page Facebook DogFit
              </a>
            </li>
            <li>
              <a
                href={dogfitContact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-turquoise-dark"
              >
                Facebook (Marie Démaris)
              </a>
            </li>
          </ul>
        </div>
      </div>

      <form action={submitContactMessage} className="mt-10 max-w-xl space-y-5">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-brand-brown">
            Nom
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-1 w-full rounded-lg border border-brand-brown/20 px-4 py-2.5 focus:border-brand-turquoise focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-brand-brown">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-1 w-full rounded-lg border border-brand-brown/20 px-4 py-2.5 focus:border-brand-turquoise focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="message" className="text-sm font-semibold text-brand-brown">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="mt-1 w-full rounded-lg border border-brand-brown/20 px-4 py-2.5 focus:border-brand-turquoise focus:outline-none"
          />
        </div>
        {/* Piège à robots : champ invisible, jamais rempli par un humain. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Ne pas remplir</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <SubmitButton>Envoyer</SubmitButton>
      </form>
    </Container>
  );
}
