import { faqItems } from "@/data/faq";
import { media } from "@/data/media";
import { profile, profileLinks } from "@/data/profile";
import { getAbsoluteUrl, siteConfig } from "@/lib/site";

export function getHomeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": getAbsoluteUrl("/#leidiane-nogueira"), name: profile.fullName, jobTitle: profile.profession, image: getAbsoluteUrl(media.portrait.src), description: profile.bio, knowsAbout: ["Direito de Família", "Direito das Sucessões", "Divórcio", "Pensão alimentícia", "Guarda", "Visitas", "Inventário"] },
      { "@type": "Organization", "@id": getAbsoluteUrl("/#organization"), name: siteConfig.alternateName, url: getAbsoluteUrl(), telephone: profileLinks.whatsapp, description: siteConfig.description, founder: { "@id": getAbsoluteUrl("/#leidiane-nogueira") } },
      { "@type": "WebSite", url: getAbsoluteUrl(), name: siteConfig.name, description: siteConfig.description, inLanguage: siteConfig.language },
      { "@type": "Service", name: "Direito de Família e Sucessões", serviceType: "Atendimento jurídico presencial e on-line", provider: { "@id": getAbsoluteUrl("/#organization") } },
      { "@type": "FAQPage", mainEntity: faqItems.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) },
    ],
  };
}
