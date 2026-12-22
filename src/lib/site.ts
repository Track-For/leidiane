export const siteConfig = {
  name: "Leidiane Nogueira",
  alternateName: "Leidiane Nogueira Advocacia",
  title: "Leidiane Nogueira | Direito de Família e Sucessões",
  description: "Advogada em Direito de Família e Sucessões. Divórcio, pensão, guarda, visitas e inventário. Atendimento presencial e on-line. (62) 98424-5975.",
  language: "pt-BR",
  locale: "pt_BR",
  themeColor: "#ffffff",
  keywords: ["Leidiane Nogueira", "advogada", "Direito de Família", "Sucessões", "divórcio", "pensão", "guarda", "visitas", "inventário"],
} as const;

function withProtocol(value: string) {
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function getSiteUrl() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL ??
    "http://localhost:3000";

  return withProtocol(configuredUrl.trim()).replace(/\/$/, "");
}

export function getAbsoluteUrl(path = "/") {
  return new URL(path, `${getSiteUrl()}/`).toString();
}
