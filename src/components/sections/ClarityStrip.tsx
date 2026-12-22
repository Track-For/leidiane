import { Globe2, MessagesSquare, ShieldCheck } from "lucide-react";

import { profile } from "@/data/profile";

const items = [
  {
    icon: Globe2,
    title: "Família e Sucessões",
    detail: "Divórcio, pensão, guarda, visitas e inventário",
  },
  {
    icon: MessagesSquare,
    title: "Presencial e on-line",
    detail: "Atendimento com agendamento",
  },
  {
    icon: ShieldCheck,
    title: "Escuta e clareza",
    detail: `Orientação jurídica para ${profile.audience}`,
  },
] as const;

export function ClarityStrip() {
  return (
    <section className="clarity-strip" aria-label="Informações principais">
      <div className="site-container clarity-strip__grid">
        {items.map(({ icon: Icon, title, detail }) => (
          <div key={title} className="clarity-strip__item">
            <Icon aria-hidden="true" size={21} strokeWidth={1.5} />
            <div>
              <strong>{title}</strong>
              <span>{detail}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
