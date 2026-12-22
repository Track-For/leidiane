import Image from "next/image";

import { ImageReveal } from "@/components/ui/ImageReveal";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { media } from "@/data/media";

export function EditorialGallery() {
  return (
    <section className="section editorial-gallery" aria-labelledby="editorial-gallery-title">
      <div className="site-container">
        <div className="editorial-gallery__header">
          <SplitHeading id="editorial-gallery-title" className="section-title">
            Presença e compromisso em cada etapa
          </SplitHeading>
          <Reveal className="editorial-gallery__intro">
            <p>
              Cada família tem uma história. O atendimento começa pela escuta e pela compreensão do que precisa ser cuidado juridicamente.
            </p>
          </Reveal>
        </div>

        <div className="editorial-gallery__grid">
          <figure className="editorial-gallery__item editorial-gallery__item--left">
            <ImageReveal mode="curtain" delay={0.08}>
              <div className="editorial-gallery__frame editorial-gallery__frame--side">
                <video src="/videos/WhatsApp Video 2026-11-17 at 07.41.00.mp4" poster="/images/leidiane-video-galeria.jpg" controls playsInline preload="none" aria-label="Leidiane Nogueira em vídeo" style={{ width: "100%", height: "100%", objectFit: "contain", background: "#fcfaf5" }} />
              </div>
            </ImageReveal>
            <figcaption className="media-caption editorial-gallery__caption">
              <span>Clareza para decidir</span>
              <small>Orientação para compreender as possibilidades do seu caso</small>
            </figcaption>
          </figure>

          <figure className="editorial-gallery__item editorial-gallery__item--center">
            <ImageReveal mode="vertical">
              <div className="editorial-gallery__frame editorial-gallery__frame--center">
                <Image
                  src={media.support.src}
                  alt={media.support.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={media.support.blurDataURL}
                  sizes="(max-width: 900px) 100vw, 44vw"
                />
              </div>
            </ImageReveal>
            <figcaption className="media-caption editorial-gallery__caption">
              <span>Trajetória e presença</span>
              <small>Leidiane Nogueira, na vida e na advocacia</small>
            </figcaption>
          </figure>

          <figure className="editorial-gallery__item editorial-gallery__item--right">
            <ImageReveal mode="vertical" delay={0.14}>
              <div className="editorial-gallery__frame editorial-gallery__frame--side">
                <Image
                  src={media.portrait.src}
                  alt={media.portrait.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={media.portrait.blurDataURL}
                  sizes="(max-width: 900px) 100vw, 29vw"
                />
              </div>
            </ImageReveal>
            <figcaption className="media-caption editorial-gallery__caption">
              <span>Um passo de cada vez</span>
              <small>Atendimento presencial e on-line</small>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
