import "@/public/main-styles/globals.css";
import "bootstrap/dist/css/bootstrap.css";
import type { Metadata } from "next";
import { Locale, i18n } from "@/i18n.config";
import Header from "../components/header";
import { Roboto } from "next/font/google";
import Footer from "../components/footer/footer";
import "@/public/main-styles/style.css";
import "@/public/main-styles/color-styles.css";
import "@/public/main-styles/themify-icons.css";
const roboto = Roboto({ weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Erdenes Mongol",
  description: "Developed by Mongolcontent LLC",
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

const baseURl = process.env.BACKEND_URL;

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  return (
    <html lang={params.lang}>
      <body className={roboto.className}>
        <Header lang={params.lang} baseURL={baseURl} />
        <main>{children}</main>
        <Footer lang={params.lang} baseURL={baseURl} />
      </body>
    </html>
  );
}
