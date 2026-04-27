export const SITE = {
  name: "Integrated Turning",
  domain: "integratedturning.com",
  whatsappNumber: "971564476673",
  whatsappDisplay: "+971 56 447 6673",
  email: "contact@integratedengturning.com",
  address: "Sajaa Industrial, Sharjah, UAE — behind Emirates Road, Plot 3",
  mapUrl: "https://maps.app.goo.gl/hnfe9bp4ZKyHHPeUA?g_st=ic",
  facebook: "https://www.facebook.com/integratedturning",
  instagram: "https://www.instagram.com/integratedturning",
  tiktok: "https://www.tiktok.com/@integratedturning",
} as const;

export const waLink = (text?: string): string => {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

export type Locale = "en" | "ar";

export const LOCALES: Locale[] = ["en", "ar"];

export const isRtl = (locale: Locale): boolean => locale === "ar";
