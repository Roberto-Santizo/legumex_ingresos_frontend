import { BellRing, CandyCane, Gift, Snowflake, Sparkles, Star, TreePine, type LucideIcon } from "lucide-react";

const MENSAJES = [
  "Feliz Navidad",
  "Gracias por un año de trabajo bien hecho",
  "Juntos hacemos grande a nuestra empresa",
  "Un abrazo para cada familia",
  "Que el próximo año nos encuentre igual de unidos",
  "Felices fiestas",
];

const FRASE = "Que la magia de la Navidad ilumine cada hogar 🎄";

// Íconos de lucide-react (misma librería que usa el header), cada uno con su color y animación
const ADORNOS: { Icon: LucideIcon; color: string; anim: string }[] = [
  { Icon: Star, color: "text-amber-400 fill-amber-400/30", anim: "animate-[navidadBrillo_2.4s_ease-in-out_infinite]" },
  { Icon: Gift, color: "text-red-400", anim: "animate-[navidadSalto_2.2s_ease-in-out_infinite]" },
  { Icon: Snowflake, color: "text-sky-300", anim: "animate-[spin_9s_linear_infinite]" },
  { Icon: BellRing, color: "text-amber-300", anim: "animate-[navidadCampana_1.8s_ease-in-out_infinite] origin-top" },
  { Icon: CandyCane, color: "text-rose-400", anim: "animate-[navidadPendulo_3s_ease-in-out_infinite] origin-top" },
  { Icon: Sparkles, color: "text-emerald-300", anim: "animate-[navidadBrillo_3s_ease-in-out_infinite]" },
];

// Copos de nieve que caen dentro de la cinta (posiciones fijas para que no "salten")
const NIEVE = [
  { left: "6%", delay: "0s", dur: "5s", size: 2 },
  { left: "17%", delay: "2.1s", dur: "6.5s", size: 3 },
  { left: "29%", delay: "1.2s", dur: "4.6s", size: 2 },
  { left: "41%", delay: "3.4s", dur: "6s", size: 2 },
  { left: "53%", delay: ".6s", dur: "5.4s", size: 3 },
  { left: "64%", delay: "2.8s", dur: "4.8s", size: 2 },
  { left: "76%", delay: "1.7s", dur: "6.2s", size: 3 },
  { left: "88%", delay: "3.9s", dur: "5.2s", size: 2 },
];

export default function ChristmasMarquee() {
  const loop = [...MENSAJES, ...MENSAJES]; // duplicado para un loop sin cortes

  return (
    <div className="flex items-center gap-3 mt-0.5 max-w-full">
      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-300 whitespace-nowrap bg-red-500/15 border border-red-400/40 rounded-full pl-1.5 pr-2.5 py-0.5">
        <TreePine className="w-4 h-4 text-emerald-400 animate-[navidadBrillo_3s_ease-in-out_infinite]" />
        Merry Christmas
      </span>

      <div
        className="relative overflow-hidden min-w-0 w-40 sm:w-60 md:w-90 lg:w-120 xl:w-150 bg-emerald-950/40 border border-emerald-700/50 rounded-full px-3 py-1"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        }}
      >
        {/* Nieve */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {NIEVE.map((c, i) => (
            <span
              key={i}
              className="absolute -top-1 rounded-full bg-white/70 animate-[navidadNieve_linear_infinite]"
              style={{
                left: c.left,
                width: c.size,
                height: c.size,
                animationDuration: c.dur,
                animationDelay: c.delay,
              }}
            />
          ))}
        </div>

        <div className="relative flex items-center gap-4 w-max animate-[navidadMarquee_55s_linear_infinite] hover:[animation-play-state:paused]">
          {loop.map((msg, i) => {
            const { Icon, color, anim } = ADORNOS[(i % MENSAJES.length) % ADORNOS.length];
            return (
              <span
                key={i}
                className="flex items-center gap-4 leading-none select-none whitespace-nowrap"
              >
                <span className="text-xs sm:text-sm font-semibold text-slate-200">
                  {msg}
                </span>
                <Icon className={`w-4 h-4 shrink-0 ${color} ${anim}`} />
              </span>
            );
          })}
        </div>
      </div>

      <span className="hidden 2xl:flex items-center gap-1.5 text-xs italic text-amber-300/80 whitespace-nowrap">
        <Sparkles className="w-4 h-4 text-amber-300" />
        {FRASE}
      </span>

      <style>{`
        @keyframes navidadMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes navidadNieve {
          0%   { transform: translate(0, 0); opacity: 0; }
          15%  { opacity: 1; }
          100% { transform: translate(6px, 34px); opacity: 0; }
        }
        @keyframes navidadBrillo {
          0%, 100% { filter: drop-shadow(0 0 0 transparent); transform: scale(1); }
          50%      { filter: drop-shadow(0 0 4px rgba(251, 191, 36, .8)); transform: scale(1.12); }
        }
        @keyframes navidadSalto {
          0%, 60%, 100% { transform: translateY(0); }
          30%           { transform: translateY(-2px); }
        }
        @keyframes navidadCampana {
          0%, 100% { transform: rotate(0deg); }
          20%      { transform: rotate(14deg); }
          40%      { transform: rotate(-12deg); }
          60%      { transform: rotate(6deg); }
          80%      { transform: rotate(-4deg); }
        }
        @keyframes navidadPendulo {
          0%, 100% { transform: rotate(-8deg); }
          50%      { transform: rotate(8deg); }
        }
      `}</style>
    </div>
  );
}
