import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/container";
import { LinkButton } from "@/components/button";
import { FormulaCards, type FormulaCard } from "@/components/formula-cards";
import { JumpSteps } from "@/components/jump-steps";
import {
  dogfitFormulas,
  dogfitJumpCoaching,
  dogfitFollowUpLevels,
  dogfitPricing,
  dogfitFollowUpDetails,
  dogfitVideoAnalysis,
  dogfitRenewalExample,
  dogfitMateriel,
  dogfitMaterielImages,
  dogfitMaterielSaut,
} from "@/lib/placeholder-data";

export const metadata = {
  title: "Coaching en ligne",
  description:
    "Le coaching fitness canin en ligne DOGFIT : formules Fondations, Fitness et Technique de saut, niveaux de suivi, tarifs, corrections vidéo et matériel nécessaire.",
  alternates: { canonical: "/cours/coaching-en-ligne" },
};

const formulaImages = {
  fondations: {
    src: "/coaching/fondations.webp",
    alt: "Chien debout de profil, pattes avant et arrière posées sur des repères",
    // Cadrage calé pour garder les oreilles et les pattes visibles.
    className: "object-[50%_25%]",
  },
  fitness: {
    src: "/fitness-canin/exercice-equilibre-plateformes.jpg",
    alt: "Chien en extension entre deux plateformes d'équilibre en extérieur",
  },
};

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm text-brand-brown/80">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="text-brand-turquoise-dark">•</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

// Matériel commun aux formules Fondations et Fitness.
function MaterielFitness() {
  return (
    <div className="mt-8 border-t border-brand-brown/10 pt-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="font-bold text-brand-brown">Matériel nécessaire</h3>
          <BulletList items={dogfitMateriel.minimum} />
        </div>
        <div>
          <h3 className="font-bold text-brand-brown">
            Pour fabriquer votre plateforme
          </h3>
          <BulletList items={dogfitMateriel.dimensions} />
          <p className="mt-3 text-sm text-brand-brown/70">
            {dogfitMateriel.note}
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {dogfitMaterielImages.map((image) => (
          <div
            key={image.src}
            className="overflow-hidden rounded-xl ring-1 ring-brand-brown/10"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-auto w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

const [fondationsCard, fitnessCard]: FormulaCard[] = dogfitFormulas.map((formula) => ({
  id: formula.id,
  name: formula.name,
  tagline: formula.tagline,
  image: formulaImages[formula.id],
  detail: (
    <>
      <div className="mt-3 grid gap-8 md:grid-cols-[2fr_3fr]">
        <div>
          <p className="text-sm text-brand-brown/70">{formula.description}</p>
          <BulletList items={formula.features} />
        </div>
        <div className="space-y-3 text-sm text-brand-brown/70">
          {formula.details.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <MaterielFitness />
    </>
  ),
}));

const jumpCard: FormulaCard = {
  id: dogfitJumpCoaching.id,
  name: dogfitJumpCoaching.name,
  tagline: dogfitJumpCoaching.tagline,
  image: {
    src: "/coaching/technique-de-saut.jpg",
    alt: "Chien marron franchissant une haie d'agility",
    // Cadrage à gauche : garde la barre et le montant de la haie visibles.
    className: "object-left",
  },
  detail: (
    <>
      <JumpSteps />
      <p className="mt-6 text-brand-brown/80">
        {dogfitJumpCoaching.youngDog}
      </p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="font-bold text-brand-brown">Au programme</h3>
          <BulletList items={dogfitJumpCoaching.programme} />
        </div>
        <div>
          <h3 className="font-bold text-brand-brown">Conditions</h3>
          <BulletList items={dogfitJumpCoaching.conditions} />
        </div>
      </div>
      <div className="mt-8 border-t border-brand-brown/10 pt-6">
        <h3 className="font-bold text-brand-brown">Matériel nécessaire</h3>
        <BulletList items={dogfitMaterielSaut} />
      </div>
    </>
  ),
};

// Même ordre que les colonnes du tableau des tarifs.
const formulaCards = [fondationsCard, jumpCard, fitnessCard];

export default function CoachingEnLignePage() {
  return (
    <Container className="py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-brand-turquoise-dark">
        Coaching en ligne
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-brand-brown sm:text-4xl">
        Les formules DOGFIT
      </h1>
      <p className="mt-4 max-w-2xl text-brand-brown/70">
        Chaque formule combine un bilan initial, un programme d&apos;exercices
        et des corrections vidéo personnalisées, à suivre depuis votre espace
        élève et un groupe de suivi privé.
      </p>

      <FormulaCards cards={formulaCards} />

      <h2 className="mt-14 text-lg font-bold text-brand-brown">
        Les niveaux de suivi
      </h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {dogfitFollowUpLevels.map((level) => (
          <div key={level.id} className="rounded-2xl bg-brand-cream-dark p-6">
            <h3 className="font-bold text-brand-brown">{level.name}</h3>
            <p className="mt-2 text-sm text-brand-brown/70">
              {level.description}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-lg font-bold text-brand-brown">Tarifs</h2>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-brown/10">
        <table className="w-full min-w-[480px] table-fixed border-collapse text-center">
          <thead>
            <tr>
              <th className="bg-white p-4 text-left text-sm text-brand-brown/60" />
              <th className="w-[23%] bg-brand-turquoise px-2 py-4 text-sm font-bold uppercase tracking-wide text-white">
                Fondations
              </th>
              <th className="w-[23%] bg-brand-orange px-2 py-4 text-sm font-bold uppercase tracking-wide text-white">
                Technique de saut
              </th>
              <th className="w-[23%] bg-brand-brown-light px-2 py-4 text-sm font-bold uppercase tracking-wide text-white">
                Fitness
              </th>
            </tr>
          </thead>
          <tbody>
            {dogfitPricing.map((row) => (
              <tr key={row.level} className="border-t border-brand-brown/10">
                <th
                  scope="row"
                  className="p-4 text-left text-sm font-semibold text-brand-brown"
                >
                  {row.level}
                </th>
                <td className="p-4 font-bold text-brand-brown">
                  {row.fondations !== null ? `${row.fondations} €` : "—"}
                </td>
                <td className="p-4 font-bold text-brand-brown">
                  {row.saut !== null ? `${row.saut} €` : "—"}
                </td>
                <td className="p-4 font-bold text-brand-brown">
                  {row.fitness} €
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-brand-brown/50">
        Le tarif « Renouvellement » s&apos;applique si l&apos;interruption entre
        deux suivis est inférieure à un mois. Le niveau « Solo » n&apos;existe
        que pour la formule Fitness.
      </p>

      <h2 className="mt-14 text-lg font-bold text-brand-brown">
        Fonctionnement du suivi
      </h2>
      <ul className="mt-6 space-y-3 text-sm text-brand-brown/70">
        {dogfitFollowUpDetails.map((detail) => (
          <li key={detail} className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-turquoise-dark" />
            {detail}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 text-lg font-bold text-brand-brown">
        Détails du renouvellement
      </h2>
      <div className="mt-6 max-w-2xl space-y-3 text-sm text-brand-brown/70">
        {dogfitRenewalExample.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <h2 className="mt-14 text-lg font-bold text-brand-brown">
        Analyse de vos vidéos
      </h2>
      <ul className="mt-6 space-y-3 text-sm text-brand-brown/70">
        {dogfitVideoAnalysis.map((detail) => (
          <li key={detail} className="flex gap-3">
            <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-brand-turquoise-dark" />
            {detail}
          </li>
        ))}
      </ul>

      <p className="mt-10 max-w-2xl text-sm text-brand-brown/70">
        Vous préférez travailler en présentiel ? Découvrez les{" "}
        <Link
          href="/cours/presentiel"
          className="font-semibold text-brand-orange hover:underline"
        >
          cours en présentiel
        </Link>{" "}
        ou la{" "}
        <Link
          href="/cours/classe-en-ligne"
          className="font-semibold text-brand-orange hover:underline"
        >
          classe en ligne
        </Link>
        .
      </p>

      <div className="mt-8">
        <LinkButton href="/contact" variant="accent">
          Être recontacté·e
        </LinkButton>
      </div>
    </Container>
  );
}
