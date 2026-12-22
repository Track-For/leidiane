import { Laptop } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { InfoPill } from "@/components/ui/InfoPill";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { onlineAttendance } from "@/data/attendance";

export function AttendanceModes() {
  return (
    <section id="atendimento" className="section attendance-section">
      <div className="site-container attendance-shell">
        <div className="attendance-intro">
          <SplitHeading className="section-title">Orientação perto de você</SplitHeading>
          <p>Consultas presenciais e on-line, com atenção à sua rotina e às particularidades da sua família</p>
        </div>

        <div className="attendance-experience">
          <div className="online-mode-summary">
            <span>Formato de atendimento</span>
            <strong>Presencial e on-line</strong>
            <p>Escolha o formato de atendimento e combine seu horário pelo WhatsApp</p>
          </div>

          <div className="mode-detail">
            <div className="mode-detail__icon">
              <Laptop aria-hidden="true" size={31} strokeWidth={1.25} />
            </div>
            <InfoPill>{onlineAttendance.meta}</InfoPill>
            <h3>{onlineAttendance.title}</h3>
            <p className="mode-detail__summary">{onlineAttendance.summary}</p>
            <p>{onlineAttendance.detail}</p>
            <ButtonLink href="#contato" variant="secondary" showArrow>
              Agendar conversa
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
