import { Locale, i18n } from "@/i18n.config";
import "bootstrap/dist/css/bootstrap.css";
import { getDictionary } from "@/lib/dictionary";
import HomeProjects from "../components/home/projects/projects";
import dynamic from "next/dynamic";
import axios from "axios";

const Banner = dynamic(() => import('../components/banner'), {
  ssr: true,
});

const SectionRender = dynamic(() => import('../components/home/sectionRender'), {
  ssr: true,
});


export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}
const baseURl = process.env.BACKEND_URL;

export default async function Home({ params }: { params: { lang: Locale } }) {
  const { page, buttons, banner } = await getDictionary(params.lang);
  const res = await axios.get(`${process.env.BACKEND_URL}/api/web-config`);
	const mainData: any = res.data.data;

  return (
    <div>
      <Banner lang={params.lang} buttons={buttons} banner={banner} baseURL={baseURl} />
      <HomeProjects banner={banner} button={buttons} lang={params.lang} baseURL={baseURl}></HomeProjects>
      <section className=" pt-0">
        <SectionRender lang={params.lang} buttons={buttons} page={page} baseURL={baseURl} mainData={mainData}></SectionRender>
      </section>
    </div>
  );
}
