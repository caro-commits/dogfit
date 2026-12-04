import { StageTabs } from "./stage-tabs";

// En-tête commun aux pages de stage : sélecteur, titre et filet.
export function StageHeader({
  active,
  title,
}: {
  active: "fitness" | "saut";
  title: string;
}) {
  return (
    <>
      <StageTabs active={active} />
      <h1 className="text-3xl font-extrabold uppercase tracking-wide text-brand-turquoise-dark sm:text-4xl">
        Organisation de stage
        <br />
        {title}
      </h1>
      <div className="mt-10 border-t-4 border-brand-brown" />
    </>
  );
}
