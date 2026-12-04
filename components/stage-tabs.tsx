import Link from "next/link";

const tabs = [
  { id: "fitness", href: "/stages", label: "Stage fitness" },
  { id: "saut", href: "/stages/saut", label: "Stage technique de saut" },
] as const;

// Sélecteur placé en haut des deux pages de stage.
export function StageTabs({ active }: { active: (typeof tabs)[number]["id"] }) {
  return (
    <nav aria-label="Type de stage" className="mb-10 flex flex-wrap gap-3">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <Link
            key={tab.id}
            href={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
              isActive
                ? "bg-brand-turquoise text-white"
                : "bg-brand-cream-dark text-brand-brown hover:bg-brand-turquoise-light hover:text-brand-turquoise-dark"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
