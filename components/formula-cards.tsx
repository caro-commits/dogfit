"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";

export type FormulaCard = {
  id: string;
  name: string;
  tagline: string;
  image: { src: string; alt: string; className?: string };
  detail: ReactNode;
};

// Cartes photo des formules : un clic ouvre le détail complet sous les cartes.
// Tous les détails restent dans le HTML (attribut hidden) pour le référencement.
export function FormulaCards({ cards }: { cards: FormulaCard[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const panelsRef = useRef<HTMLDivElement>(null);

  function toggle(id: string) {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) {
      // Attend l'affichage du panneau avant de faire défiler jusqu'à lui.
      requestAnimationFrame(() => {
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        panelsRef.current?.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    }
  }

  return (
    <>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cards.map((card) => {
          const isOpen = card.id === openId;
          return (
            <div
              key={card.id}
              className={`group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md ${
                isOpen
                  ? "ring-2 ring-brand-turquoise"
                  : "ring-1 ring-brand-brown/5"
              }`}
            >
              <div className="relative aspect-3/2 overflow-hidden">
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className={`object-cover transition-transform duration-300 motion-safe:group-hover:scale-105 ${card.image.className ?? ""}`}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-bold text-brand-brown">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`formule-${card.id}`}
                    onClick={() => toggle(card.id)}
                    className="cursor-pointer text-left after:absolute after:inset-0"
                  >
                    {card.name}
                  </button>
                </h2>
                <p className="mt-1 flex-1 text-sm text-brand-brown/70">
                  {card.tagline}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-4 text-sm font-semibold text-brand-turquoise-dark"
                >
                  {isOpen ? "Masquer le détail ↑" : "Voir le détail ↓"}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div ref={panelsRef} className="scroll-mt-24 lg:scroll-mt-40">
        {cards.map((card) => (
          <section
            key={card.id}
            id={`formule-${card.id}`}
            aria-label={`Détail de la formule ${card.name}`}
            hidden={card.id !== openId}
            className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-brown/5 sm:p-8"
          >
            <p className="text-xl font-bold text-brand-brown">{card.name}</p>
            <div>{card.detail}</div>
          </section>
        ))}
      </div>
    </>
  );
}
