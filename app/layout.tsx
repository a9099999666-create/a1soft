import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://a1soft.ru"),
  title: {
    default: "A1Soft — сложное должно быть простым",
    template: "%s · A1Soft",
  },
  description:
    "A1Soft — международная команда. Сложное должно быть простым. Собственные продукты в программной разработке и искусственном интеллекте.",
  applicationName: "A1Soft",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "https://a1soft.ru",
    siteName: "A1Soft",
    title: "A1Soft — сложное должно быть простым",
    description:
      "Международная команда. Собственные продукты в программной разработке и искусственном интеллекте.",
  },
};

export const viewport: Viewport = {
  themeColor: "#06111B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.className} ${inter.variable} h-full antialiased`}
    >
      <body id="top" className="min-h-full">
        {children}
      </body>
    </html>
  );
}
