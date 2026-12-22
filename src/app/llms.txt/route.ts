import { faqItems } from "@/data/faq";
import { profile, profileLinks } from "@/data/profile";
import { getAbsoluteUrl, siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const content = `# ${siteConfig.alternateName}
${siteConfig.description}
Profissional: ${profile.fullName}, ${profile.profession}.
Áreas: divórcio, pensão alimentícia, guarda, visitas e inventário.
Atendimento presencial e on-line, com agendamento.
WhatsApp: ${profileLinks.whatsapp}
Contato: ${getAbsoluteUrl("/#contato")}
${faqItems.map(item => `## ${item.question}\n${item.answer}`).join("\n\n")}`;
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
