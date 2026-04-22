export const SITE_CONFIG = {
  whatsappNumber: "5492617791401",

  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}`;
  },

  instagramHandle: "cajasruaj",
  get instagramUrl() {
    return `https://instagram.com/${this.instagramHandle}`;
  },

  contactEmail: "cajas.ruaj@gmail.com",
  get contactEmailUrl() {
    return `mailto:${this.contactEmail}`;
  },

  whatsappDisplay: "+54 9 261 779-1401",
} as const;
