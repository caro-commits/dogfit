import Link from "next/link";
import { Container } from "@/components/container";
import { StageTabs } from "@/components/stage-tabs";

export const metadata = {
  title: "Stage initiation fitness canin",
  description:
    "Organisation du stage d'initiation au fitness canin avec Marie Démaris : conditions, infrastructures, informations pour les participants, horaires, programme et tarifs.",
  alternates: { canonical: "/stages" },
};

type Kind = "pratique" | "théorique";

const conditions = [
  "Seuls les chiens en bonne santé et aptes à la pratique d'une activité physique sont acceptés, quel que soit leur niveau.",
  "Les chiots sont acceptés à partir de 8 mois (le chien doit savoir être récompensé avec de la nourriture).",
  "Maximum 8 binômes.",
];

const aPrevoir = [
  "Des récompenses de petite taille (beaucoup !!)",
  "De quoi prendre des notes afin de pouvoir reproduire les exercices à la maison",
  "De l'eau pour son chien (et pour soi !)",
  "Le nécessaire pour que le chien puisse patienter confortablement en voiture entre les passages",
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
        text: "Théorie : anatomie et biomécanique de base, présentation du fitness canin",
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
      { text: "Échauffement / récupération", kind: "théorique" },
      { text: "Les étirements / assouplissement", kind: "pratique" },
      { text: "Comment s'organiser pour rester motivé", kind: "théorique" },
    ],
  },
];

const devisComprend = [
  "Mes honoraires d'intervention (400 € par jour)",
  "Les frais de déplacement",
  "Les frais d'hébergement (uniquement lorsque la distance ou les horaires ne permettent pas une arrivée et/ou un retour le jour même)",
];

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2">
      <span className="text-brand-turquoise-dark">•</span>
      <span>{children}</span>
    </li>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-extrabold uppercase tracking-wide text-brand-orange">
      {children}
    </h2>
  );
}

const section = "mt-12 border-t border-brand-brown/10 pt-10";

export default function StagesPage() {
  return (
    <Container className="max-w-4xl py-16">
      <StageTabs active="fitness" />
      <h1 className="text-3xl font-extrabold uppercase tracking-wide text-brand-turquoise-dark sm:text-4xl">
        Organisation de stage
        <br />
        Initiation fitness canin
      </h1>

      <section className="mt-10 border-t-4 border-brand-brown pt-8">
        <SectionTitle>Conditions :</SectionTitle>
        <ul className="mt-4 space-y-2 text-brand-brown/80">
          {conditions.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
          <Bullet>
            Pour un stage de 2 jours,{" "}
            <strong className="text-red-600">
              les participants avec chiens s&apos;engagent à faire les 2 jours
            </strong>{" "}
            (la 2<sup>e</sup> journée étant la continuité de la 1<sup>re</sup>).
          </Bullet>
          <Bullet>Auditeurs libres acceptés sur une journée ou sur les 2.</Bullet>
        </ul>
      </section>

      <section className={section}>
        <SectionTitle>Infrastructures</SectionTitle>
        <p className="mt-4 text-brand-brown/80">
          L&apos;organisateur mettra à disposition :
        </p>
        <p className="mt-3 text-brand-brown/80">
          Un espace abrité (barnum, salle, auvent, etc.), d&apos;une superficie
          idéale d&apos;environ 8 m × 5 m. Je reste toutefois adaptable sur ce
          point. N&apos;hésitez pas à me faire part des infrastructures dont
          vous disposez afin que nous trouvions ensemble la solution la plus
          adaptée.
        </p>
        <p className="mt-3 text-brand-brown/80">
          J&apos;apporte l&apos;ensemble du matériel spécifique nécessaire au
          déroulement du stage.
        </p>
      </section>

      <section className={section}>
        <SectionTitle>Informations importantes pour les participants</SectionTitle>
        <p className="mt-4 text-brand-brown/80">
          Chaque participant devra prévoir :
        </p>
        <ul className="mt-2 space-y-2 text-brand-brown/80">
          {aPrevoir.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </ul>
        <p className="mt-4 text-brand-brown/80">
          Les chiens doivent être capables d&apos;attendre sereinement leur tour
          en voiture. Il est donc important de prévoir tout le nécessaire pour
          assurer leur confort et leur sécurité en fonction des conditions
          météorologiques (protection contre la chaleur, couverture, caisse de
          transport, etc.).
        </p>
      </section>

      <section className={section}>
        <SectionTitle>Horaires :</SectionTitle>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {horaires.map((jour) => (
            <div key={jour.title} className="rounded-2xl bg-brand-cream-dark p-5">
              <h3 className="font-bold text-brand-brown">{jour.title}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-brand-brown/80">
                {jour.lines.map((line) => (
                  <Bullet key={line}>{line}</Bullet>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className={section}>
        <SectionTitle>Programme :</SectionTitle>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {jours.map((jour) => (
            <div
              key={jour.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-brown/5"
            >
              <h3 className="text-base font-bold text-brand-brown">{jour.title}</h3>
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
        <p className="mt-4 text-sm italic text-brand-brown/70">
          NB : Je m&apos;adapte en fonction du groupe, il est possible que le
          programme diffère légèrement en fonction des demandes et de
          l&apos;avancée sur les exercices.
        </p>
      </section>

      <section className={section}>
        <SectionTitle>Tarifs :</SectionTitle>
        <p className="mt-4 text-brand-brown/80">
          Les tarifs sont établis sur devis sachant que ma journée de prestation
          est de{" "}
          <span className="whitespace-nowrap font-bold text-brand-turquoise-dark">
            400 €
          </span>
          . Merci de{" "}
          <Link
            href="/contact"
            className="font-semibold text-brand-orange hover:underline"
          >
            m&apos;indiquer le lieu du stage
          </Link>{" "}
          afin que je puisse établir un devis adapté.
        </p>
        <p className="mt-4 text-brand-brown/80">
          Je ne me déplace pas pour 1 seule journée de stage au-delà d&apos;un
          rayon de 170 km autour de mon domicile (Notre-Dame-de-Courson). Il est
          alors possible de faire :
        </p>
        <ul className="mt-2 space-y-2 text-brand-brown/80">
          <Bullet>2 jours de « Bases » (donc 16 binômes à trouver), ou</Bullet>
          <Bullet>1 jour « Bases » + 1 jour « Compléments » (donc 8 binômes).</Bullet>
        </ul>
        <p className="mt-4 italic text-brand-brown/70">
          À noter aussi que je propose un{" "}
          <Link
            href="/stages/saut"
            className="font-semibold not-italic text-brand-orange hover:underline"
          >
            stage technique de saut
          </Link>
          , qu&apos;il est possible de combiner avec un jour fitness.
        </p>

        <p className="mt-6 text-brand-brown/80">Le devis comprend :</p>
        <ul className="mt-2 space-y-2 text-brand-brown/80">
          {devisComprend.map((item) => (
            <Bullet key={item}>{item}</Bullet>
          ))}
        </ul>
        <p className="mt-4 text-brand-brown/80">
          Mon déjeuner est à prévoir par l&apos;organisateur. Je suis
          végétarienne, mais je ne suis pas difficile : une simple pasta box,
          une salade toute prête ou un sandwich me convient parfaitement.
        </p>
        <p className="mt-4 text-brand-brown/80">
          <strong className="text-brand-brown">À noter :</strong> l&apos;organisateur
          est libre de fixer le tarif demandé aux participants. Si vous
          souhaitez appliquer une marge sur le prix de la prestation, merci
          d&apos;en échanger avec moi au préalable afin que nous restions
          cohérents dans la communication du stage.
        </p>
      </section>
    </Container>
  );
}
