"use client";


import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const contours = [
  "M768 180 L768 800 M560 810 L976 810 M630 850 L906 850",
  "M360 330 Q768 200 1176 330 M768 180 L730 230 L806 230 Z",
  "M400 320 L260 580 L540 580 Z M260 580 Q400 770 540 580",
  "M1136 320 L996 580 L1276 580 Z M996 580 Q1136 770 1276 580",
];

export function DivanExperience() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 650px)", () => {
      const section = root.current!;
      section.dataset.draw = "true";
      const paths = section.querySelectorAll<SVGPathElement>(".divan-lines path");
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap.set(".divan-photo", { autoAlpha: 0 });
      gsap.set(".divan-information > *", { autoAlpha: 0, y: 22 });
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(1, section.offsetHeight - (section.querySelector<HTMLElement>(".divan-stage")?.offsetHeight ?? window.innerHeight))}`,
          scrub: 0.25, invalidateOnRefresh: true,
        },
      });
      // Finish the reveal halfway through the sticky range; reserve the rest for reading.
      timeline.to(paths, { strokeDashoffset: 0, duration: 2.1, stagger: { amount: 0.9 } }, 0)
        .to(".divan-photo", { autoAlpha: 1, duration: 1 }, 3)
        .to(".divan-lines", { autoAlpha: 0, duration: 0.75 }, 3.25)
        .to(".divan-information > *", { autoAlpha: 1, y: 0, duration: 0.6, stagger: { amount: 0.4 } }, 4)
        .to({}, { duration: 5 }, 5);
      let active = true;
      document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
      return () => { active = false; delete section.dataset.draw; };
    }, root);
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} id="abordagem" className="divan-section" aria-labelledby="divan-title">
      <div className="divan-stage site-container">
        <header className="divan-heading">
          <p className="divan-eyebrow">Escuta e orientação</p>
          <h2 id="divan-title">Cada história merece<br />atenção e clareza.</h2>
          <span className="divan-scroll-hint">Role para dar forma a esse encontro</span>
        </header>
        <div className="divan-composition">
          <figure className="divan-visual" aria-label="Uma balança ganha forma antes de apresentar Leidiane Nogueira">
            <video className="divan-photo" src="/videos/WhatsApp Video 2026-11-17 at 07.38.44.mp4" poster="/images/leidiane-perfil.webp" controls playsInline preload="none" aria-label="Vídeo de Leidiane Nogueira" />
            <svg className="divan-lines" viewBox="0 0 1536 1024" fill="none" aria-hidden="true">
              {contours.map((d) => <path key={d} d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />)}
            </svg>
          </figure>
          <div className="divan-information">
            <p className="divan-eyebrow">Direito de Família e Sucessões</p>
            <h3>Uma advocacia que começa pela escuta</h3>
            <p>Cada família tem uma história e cada decisão merece cuidado. O atendimento parte da sua realidade para esclarecer possibilidades e orientar os próximos passos.</p>
            <ul><li>Escuta atenta à sua história</li><li>Clareza sobre as possibilidades</li><li>Atenção em cada etapa</li></ul>
          </div>
        </div>
      </div>
    </section>
  );
}
