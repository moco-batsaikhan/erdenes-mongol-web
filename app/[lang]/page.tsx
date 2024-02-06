
import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import MnMap from "./components/map/map";
import 'bootstrap/dist/css/bootstrap.css';
import Currency from "./components/currency/currency";

export default async function Home({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const { page } = await getDictionary(lang);

  return (
    <section className="py-24">
      <div className="container">
        <h1 className="text-3xl font-bold">{page.home.title}</h1>
        <p className="text-gray-500">{page.home.description}</p>
      </div>

<div> <Currency/></div>
      <div>
        <MnMap />
      </div>
    </section>
  );
}
