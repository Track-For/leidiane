import { createSocialCard } from "@/lib/social-card";

export const alt = "Leidiane Nogueira — Direito de Família e Sucessões";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialCard();
}
