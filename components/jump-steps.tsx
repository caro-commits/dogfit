import { dogfitJumpCoaching } from "@/lib/placeholder-data";

const markers = [
  { x: 75, y: 150 },
  { x: 225, y: 150 },
  { x: 375, y: 40 },
  { x: 525, y: 150 },
];

// Trajectoire d'un saut : chaque difficulté est placée là où elle apparaît.
export function JumpSteps() {
  return (
    <div className="mt-4 rounded-2xl bg-brand-cream-dark p-5 sm:p-6">
      <h3 className="font-bold text-brand-brown">Votre chien&hellip;</h3>
      <svg
        viewBox="0 0 600 180"
        aria-hidden="true"
        className="mt-4 h-auto w-full"
      >
        <path
          d="M10 172H590"
          className="stroke-brand-brown/20"
          strokeWidth="3"
        />
        <path
          d="M347 172V84M403 172V84M347 100H403"
          fill="none"
          className="stroke-brand-orange"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M75 150H225Q375 -70 525 150"
          fill="none"
          className="stroke-brand-turquoise"
          strokeWidth="4"
          strokeDasharray="9 8"
        />
        {markers.map((marker, index) => (
          <g key={marker.x}>
            <circle
              cx={marker.x}
              cy={marker.y}
              r="21"
              className="fill-brand-turquoise-dark"
            />
            <text
              x={marker.x}
              y={marker.y + 8}
              textAnchor="middle"
              className="fill-white text-[22px] font-bold"
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
      <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {dogfitJumpCoaching.steps.map((step, index) => (
          <li key={step.name} className="lg:px-3 lg:text-center">
            <p className="font-bold text-brand-turquoise-dark">
              {index + 1}. {step.name}
            </p>
            {step.hooks.map((hook) => (
              <p key={hook} className="mt-1 text-sm text-brand-brown/80">
                &hellip;{hook}
              </p>
            ))}
          </li>
        ))}
      </ol>
    </div>
  );
}
