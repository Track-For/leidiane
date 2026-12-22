import { ButtonLink } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="site-container final-cta__inner">
        <span className="final-cta__depth" aria-hidden="true" />
        <h2>O próximo passo começa com uma conversa</h2>
        <ButtonLink href="#contato" showArrow>
          Conversar com Leidiane
        </ButtonLink>
      </div>
    </section>
  );
}
