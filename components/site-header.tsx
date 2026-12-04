"use client";

import { useState } from "react";
import Link from "next/link";
import { Logo } from "./logo";
import { LinkButton } from "./button";

type NavItem = { href: string; label: string };
type DropdownItem = NavItem & { links: NavItem[] };

const leftLinksBefore: NavItem[] = [
  { href: "/presentation", label: "Qui suis-je ?" },
  { href: "/fitness-canin", label: "Fitness canin" },
];

const coachingMenu: DropdownItem = {
  href: "/cours",
  label: "Coaching",
  links: [
    { href: "/cours/classe-en-ligne", label: "Classe en ligne" },
    { href: "/cours/presentiel", label: "Cours en présentiel" },
    { href: "/cours/coaching-en-ligne", label: "Coaching en ligne" },
  ],
};

const stagesMenu: DropdownItem = {
  href: "/stages",
  label: "Stages",
  links: [
    { href: "/stages", label: "Stage fitness" },
    { href: "/stages/saut", label: "Stage technique de saut" },
  ],
};

const leftLinksAfter: NavItem[] = [{ href: "/blog", label: "Blog" }];

const rightLinks: NavItem[] = [
  { href: "/evenements", label: "Événements" },
  { href: "/temoignages", label: "Témoignages" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

function NavLink({ href, label }: NavItem) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-brand-brown/80 transition-colors hover:text-brand-turquoise-dark"
    >
      {label}
    </Link>
  );
}

function DropdownNavLink({ href, label, links }: DropdownItem) {
  return (
    <div className="group relative">
      <Link
        href={href}
        className="text-sm font-medium text-brand-brown/80 transition-colors hover:text-brand-turquoise-dark"
      >
        {label}
      </Link>
      <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100">
        <div className="overflow-hidden rounded-2xl bg-white py-2 shadow-lg ring-1 ring-brand-brown/10">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-2 text-sm text-brand-brown/80 transition-colors hover:bg-brand-cream hover:text-brand-turquoise-dark"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileNavLink({
  href,
  label,
  onClick,
  className = "",
}: NavItem & {
  onClick: () => void;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`block rounded-lg px-3 py-3 text-base font-medium text-brand-brown transition-colors hover:bg-brand-cream-dark ${className}`}
    >
      {label}
    </Link>
  );
}

function MobileDropdown({
  item,
  onClick,
}: {
  item: DropdownItem;
  onClick: () => void;
}) {
  return (
    <>
      <MobileNavLink href={item.href} label={item.label} onClick={onClick} />
      <div className="flex flex-col border-l-2 border-brand-turquoise/30 pl-3">
        {item.links.map((link) => (
          <MobileNavLink
            key={link.href}
            {...link}
            onClick={onClick}
            className="text-sm text-brand-brown/70"
          />
        ))}
      </div>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-brown/10 bg-brand-cream/90 backdrop-blur">
      {/* Desktop */}
      <div className="mx-auto hidden w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-3 lg:grid">
        <nav className="flex items-center gap-6">
          {leftLinksBefore.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
          <DropdownNavLink {...coachingMenu} />
          <DropdownNavLink {...stagesMenu} />
          {leftLinksAfter.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        <Logo imgClassName="h-20 w-auto object-contain sm:h-28" />

        <div className="flex items-center justify-end gap-6">
          <nav className="flex items-center gap-6">
            {rightLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <LinkButton href="/inscription" className="text-xs sm:text-sm">
            Mon espace élève
          </LinkButton>
        </div>
      </div>

      {/* Mobile / tablet */}
      <div className="flex w-full items-center justify-between px-4 py-2 lg:hidden">
        <Logo imgClassName="h-14 w-auto object-contain" onClick={close} />
        <button
          type="button"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-brand-brown transition-colors hover:bg-brand-brown/10"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-brand-brown/10 bg-brand-cream px-4 pb-4 pt-2 lg:hidden"
        >
          <LinkButton
            href="/inscription"
            onClick={close}
            className="mb-3 mt-2 w-full"
          >
            Mon espace élève
          </LinkButton>

          <div className="flex flex-col">
            {leftLinksBefore.map((link) => (
              <MobileNavLink key={link.href} {...link} onClick={close} />
            ))}
            <MobileDropdown item={coachingMenu} onClick={close} />
            <MobileDropdown item={stagesMenu} onClick={close} />
            {leftLinksAfter.map((link) => (
              <MobileNavLink key={link.href} {...link} onClick={close} />
            ))}
            {rightLinks.map((link) => (
              <MobileNavLink key={link.href} {...link} onClick={close} />
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
