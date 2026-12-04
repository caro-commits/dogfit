import Link from "next/link";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/button";

export const metadata = {
  title: "Stages",
  description:
    "Stages de fitness canin et de technique de saut avec Marie Démaris, chez les clubs et organisateurs, d'une demi-journée à deux jours. Stage d'initiation au fitness canin : programme, conditions, horaires et tarifs.",
  alternates: { canonical: "/stages" },
};

type Kind = "pratique" | "théorique";

const jours: {
  title: string;
  subtitle: string;
  items: { text: string; kind?: Kind }[];
}[] = [
  {
    title: "Jour 1 : Bases",
    subtitle: "Comprendre et construire les fondamentaux du fitness canin",
    items: [
      { text: "Présentations" },
      {
        text: "Anatomie et biomécanique de base, présentation du fitness canin",
        kind: "théorique",
      },
      { text: "Travail des cibles, pattes avant, pattes arrière", kind: "pratique" },
      { text: "Pivots et latéralisation", kind: "pratique" },
      { text: "Les postures et mouvements de base en fitness canin", kind: "pratique" },
      { text: "Le matériel de fitness", kind: "théorique" },
    ],
  },
  {
    title: "Jour 2 : Compléments",
    subtitle: "Enrichir sa pratique et découvrir de nouveaux outils",
    items: [
      { text: "Autres exercices utiles en fitness canin", kind: "pratique" },
      { text: "Introduction aux cavaletti", kind: "pratique" },
      { text: "Échauffement et récupération", kind: "théorique" },
      { text: "Les étirements et l'assouplissement", kind: "pratique" },
      { text: "Comment s'organiser pour rester motivé", kind: "théorique" },
    ],
  },
];

const conditions = [
  "Seuls les chiens en bonne santé et aptes à la pratique d'une activité physique sont acceptés, quel que soit leur niveau",
  "Les chiots sont acceptés à partir de 8 mois (le chien doit savoir être récompensé avec de la nourriture)",
  "Maximum 8 binômes",
  "Auditeurs libres acceptés sur une journée ou sur les 2",
];

const horaires = [
  {
    title: "Jour 1",
    lines: [
      "Arrivée : 8h30, pour sortir les chiens et prendre un café",
      "Début : 9h",
      "Pause déjeuner : 13h – 14h",
      "Fin : 18h",
    ],
  },
  {
    title: "Jour 2",
    lines: ["Début : 8h30", "Pause déjeuner : 13h – 14h", "Fin : 17h30"],
  },
];

const aPrevoir = [
  "Des récompenses de petite taille (beaucoup !)",
  "De quoi prendre des notes pour reproduire les exercices à la maison",
  "De l'eau pour son chien (et pour soi !)",
  "Le nécessaire pour que le chien puisse patienter confortablement en voiture entre les passages",
];

const devisComprend = [
  "Mes honoraires d'intervention (400 € par jour)",
  "Les frais de déplacement",
  "Les frais d'hébergement, uniquement lorsque la distance ou les horaires ne permettent pas une arrivée et/ou un retour le jour même",
];

const otherStages = [
  { href: "/stages/saut", label: "Stage technique de saut" },
  { href: "/stages/evenements", label: "Événements" },
];

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <span className="text-brand-turquoise-dark">•</span>
      <span>{children}</span>
    </li>
  );
}

export default function StagesPage() {
  return (
    <Container className="py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-turquoise-dark">
        En stage
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-brand-brown sm:text-4xl">
        Stages
      </h1>
      <p className="mt-4 max-w-2xl text-brand-brown/70">
        J&apos;interviens chez les clubs et organisateurs pour des stages en
        groupe, d&apos;une demi-journée à deux jours, du chiot au chien
        confirmé.
      </p>

      <nav aria-label="Types de stages" className="mt-6 flex flex-wrap gap-3">
        <a
          href="#initiation-fitness"
          aria-current="true"
          className="rounded-full bg-brand-turquoise px-5 py-2 text-sm font-semibold text-white"
        >
          Initiation fitness canin
        </a>
        {otherStages.map((stage) => (
          <Link
            key={stage.href}
            href={stage.href}
            className="rounded-full bg-brand-cream-dark px-5 py-2 text-sm font-semibold text-brand-brown transition-colors hover:bg-brand-turquoise-light hover:text-brand-turquoise-dark"
          >
            {stage.label}
          </Link>
        ))}
      </nav>

      <section id="initiation-fitness" className="mt-12 scroll-mt-24">
        <h2 className="text-2xl font-extrabold text-brand-brown sm:text-3xl">
          Stage initiation fitness canin
        </h2>
        <p className="mt-4 max-w-2xl text-brand-brown/70">
          Un stage en groupe pour découvrir le fitness canin : comprendre et
          construire les fondamentaux le premier jour, puis enrichir sa pratique
          et découvrir de nouveaux outils le second.
        </p>

        <h3 className="mt-10 text-lg font-bold text-brand-brown">Programme</h3>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {jours.map((jour) => (
            <div
              key={jour.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-brown/5"
            >
              <h4 className="text-base font-bold text-brand-brown">{jour.title}</h4>
              <p className="mt-1 text-sm font-semibold text-brand-turquoise-dark">
                {jour.subtitle}
              </p>
              <ul className="mt-4 space-y-3 text-sm text-brand-brown/80">
                {jour.items.map((item) => (
                  <li
                    key={item.text}
                    className="flex flex-wrap items-center gap-x-2 gap-y-1"
                  >
                    <span className="text-brand-turquoise-dark">•</span>
                    <span>{item.text}</span>
                    {item.kind && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                          item.kind === "pratique"
                            ? "bg-brand-turquoise-light text-brand-turquoise-dark"
                            : "bg-brand-orange/10 text-brand-orange"
                        }`}
                      >
                        Atelier {item.kind}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-sm italic text-brand-brown/60">
          Je m&apos;adapte en fonction du groupe : le programme peut différer
          légèrement selon les demandes et l&apos;avancée sur les exercices.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-brand-cream-dark p-6">
            <h3 className="font-bold text-brand-brown">Conditions</h3>
            <ul className="mt-3 space-y-2 text-sm text-brand-brown/70">
              {conditions.map((item) => (
                <Bullet key={item}>{item}</Bullet>
              ))}
              <Bullet>
                <strong className="text-brand-orange">
                  Pour un stage de 2 jours, les participants avec chiens
                  s&apos;engagent à faire les 2 jours
                </strong>{" "}
                (la 2<sup>e</sup> journée étant la continuité de la 1
                <sup>re</sup>)
              </Bullet>
            </ul>
          </div>
          <div className="rounded-2xl bg-brand-cream-dark p-6">
            <h3 className="font-bold text-brand-brown">Infrastructures</h3>
            <p className="mt-3 text-sm text-brand-brown/70">
              L&apos;organisateur met à disposition :
            </p>
            <ul className="mt-2 space-y-2 text-sm text-brand-brown/70">
              <Bullet>
                Un espace abrité (barnum, salle, auvent&hellip;), d&apos;une
                superficie idéale d&apos;environ 8 m × 5 m. Je reste adaptable
                sur ce point : n&apos;hésitez pas à me faire part des
                infrastructures dont vous disposez, afin que nous trouvions
                ensemble la solution la plus adaptée.
              </Bullet>
            </ul>
            <p className="mt-3 text-sm text-brand-brown/70">
              J&apos;apporte l&apos;ensemble du matériel spécifique nécessaire
              au déroulement du stage.
            </p>
          </div>
        </div>

        <h3 className="mt-14 text-lg font-bold text-brand-brown">Horaires</h3>
        <div className="mt-4 grid max-w-3xl gap-4 sm:grid-cols-2">
          {horaires.map((jour) => (
            <div key={jour.title} className="rounded-2xl bg-brand-cream-dark p-5">
              <h4 className="font-bold text-brand-brown">{jour.title}</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-brand-brown/70">
                {jour.lines.map((line) => (
                  <Bullet key={line}>{line}</Bullet>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-lg font-bold text-brand-brown">
          Informations importantes pour les participants
        </h3>
        <p className="mt-4 text-sm font-semibold text-brand-brown">
          Chaque participant devra prévoir :
        </p>
        <ul className="mt-2 max-w-2xl space-y-2 text-sm text-brand-brown/70">
          {aPrevoir.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm text-brand-brown/70">
          Les chiens doivent être capables d&apos;attendre sereinement leur tour
          en voiture. Il est donc important de prévoir tout le nécessaire pour
          assurer leur confort et leur sécurité en fonction des conditions
          météorologiques (protection contre la chaleur, couverture, caisse de
          transport&hellip;).
        </p>

        <h3 className="mt-12 text-lg font-bold text-brand-brown">Tarifs</h3>
        <p className="mt-4 max-w-2xl text-sm text-brand-brown/70">
          Les tarifs sont établis sur devis. Merci de m&apos;indiquer le lieu du
          stage afin que je puisse établir un devis adapté.
        </p>
        <div className="mt-4 max-w-md">
          <div className="flex items-center justify-between gap-4 rounded-xl bg-brand-cream-dark px-4 py-3">
            <span className="text-sm text-brand-brown">Journée de prestation</span>
            <span className="shrink-0 whitespace-nowrap font-bold text-brand-turquoise-dark">
              400 €
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-sm text-brand-brown/70">
          Je ne me déplace pas pour une seule journée de stage au-delà d&apos;un
          rayon de 170 km autour de mon domicile (Notre-Dame-de-Courson). Il est
          alors possible de faire :
        </p>
        <ul className="mt-2 max-w-2xl space-y-2 text-sm text-brand-brown/70">
          <Bullet>2 jours de « Bases » (donc 16 binômes à trouver), ou</Bullet>
          <Bullet>1 jour « Bases » + 1 jour « Compléments » (donc 8 binômes)</Bullet>
        </ul>

        <p className="mt-6 text-sm font-semibold text-brand-brown">
          Le devis comprend :
        </p>
        <ul className="mt-2 max-w-2xl space-y-2 text-sm text-brand-brown/70">
          {devisComprend.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </ul>
        <p className="mt-4 max-w-2xl text-sm text-brand-brown/70">
          Mon déjeuner est à prévoir par l&apos;organisateur. Je suis
          végétarienne, mais je ne suis pas difficile : une simple pasta box,
          une salade toute prête ou un sandwich me convient parfaitement.
        </p>
        <p className="mt-4 max-w-2xl text-sm text-brand-brown/70">
          <strong className="text-brand-brown">À noter :</strong> l&apos;organisateur
          est libre de fixer le tarif demandé aux participants. Si vous
          souhaitez appliquer une marge sur le prix de la prestation, merci
          d&apos;en échanger avec moi au préalable afin que nous restions
          cohérents dans la communication du stage.
        </p>

        <div className="mt-8">
          <LinkButton href="/contact" variant="accent">
            Organiser un stage
          </LinkButton>
        </div>
      </section>

      <p className="mt-10 max-w-2xl text-sm text-brand-brown/70">
        Je propose aussi un{" "}
        <Link
          href="/stages/saut"
          className="font-semibold text-brand-orange hover:underline"
        >
          stage technique de saut
        </Link>
        , qu&apos;il est possible de combiner avec un jour de fitness. Découvrez
        aussi les{" "}
        <Link
          href="/stages/evenements"
          className="font-semibold text-brand-orange hover:underline"
        >
          prochains événements
        </Link>
        .
      </p>
    </Container>
  );
}
