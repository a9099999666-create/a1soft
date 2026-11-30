export const channels = [
  {
    id: "telegram",
    href: "https://t.me/a1softchat",
    ru: "Telegram",
    en: "Telegram",
  },
  {
    id: "whatsapp",
    href: null,
    ru: "WhatsApp",
    en: "WhatsApp",
  },
  {
    id: "max",
    href: null,
    ru: "Max",
    en: "Max",
  },
  {
    id: "email",
    href: null,
    ru: "Почта",
    en: "Email",
  },
] as const;

export type ChannelId = (typeof channels)[number]["id"];
