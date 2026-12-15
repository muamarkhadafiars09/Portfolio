export const site = {
  displayName: "Muamar Khadafi",
  fullName: "Muamar Khadafi Arsyad",
  role: "Graphic Designer & Social Media Specialist",
  tagline:
    "I design visual content: posters, carousels, and social media posts. Clear, practical, and ready to publish.",
  location: "Lenteng Agung, South Jakarta",
  availability: "Open to Work",
  email: "muamar.khadafiars09@gmail.com",
  whatsappNumber: "6285194498279",
  whatsappPrefill:
    "Hi Khadafi, I found your portfolio and would like to connect.",
  instagram: "https://www.instagram.com/khadafiarsz/",
  responseNote: "I usually reply within 24 hours on business days.",
} as const;

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappPrefill)}`;
export const emailLink = `mailto:${site.email}`;
