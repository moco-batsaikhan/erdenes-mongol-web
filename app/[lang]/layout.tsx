import "@/public/main-styles/globals.css";
import "bootstrap/dist/css/bootstrap.css";
import Head from "next/head";
import type { Metadata } from "next";
import axios from "axios";
import { Locale, i18n } from "@/i18n.config";
import { Roboto } from "next/font/google";
import Footer from "../components/footer/footer";
import "@/public/main-styles/style.css";
import "@/public/main-styles/color-styles.css";
import "@/public/main-styles/themify-icons.css";
import favicon from "@/public/favicon.ico";
import { getDictionary } from "../../lib/dictionary";
import dynamic from "next/dynamic";
import Logo from "@/public/img/Logo.png"
import { GoogleAnalytics } from '@next/third-parties/google'

const roboto = Roboto({ weight: "400", subsets: ["latin"] });
const Header = dynamic(
  () => import('../components/header'),
  { ssr: false }
)

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const { layout } = await getDictionary(lang);
  
  return {
    metadataBase: new URL("https://www.erdenesmongol.mn/mn"),
    icons: favicon.src,
    title: layout.title,
    description: "Developed by Mongolcontent LLC",
    openGraph: {
      images: [{
        url: Logo.src,
        width: 800
      }],
      description: "Developed by Mongolcontent LLC", 
      siteName: "https://www.erdenesmongol.mn/mn",
      url: "https://www.erdenesmongol.mn/mn",
      type: "article"
    }
  };
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

const baseURl = process.env.BACKEND_URL;
const gaId = process.env.GAID;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {


  const res = await axios.get(`${process.env.BACKEND_URL}/api/web-config?lang=${params.lang}`);
  const mainData: any = res.data.data;
  const { footer, buttons } = await getDictionary(params.lang);
  return (
    <html lang={params.lang}>
      <Head>
        <title>Layouts Example</title>
        <meta property="og:description" content="Description of the shared link" />
      </Head>
      <body className={roboto.className}>
        <Header lang={params.lang} baseURL={baseURl} />
        <main>{children}</main>
        <Footer
          lang={params.lang}
          baseURL={baseURl}
          footer={footer}
          buttons={buttons}
        />
      </body>
      <GoogleAnalytics gaId={gaId as string} />
    </html>
  );
}
