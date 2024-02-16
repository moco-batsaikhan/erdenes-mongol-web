import Link from "next/link";
import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import banner from "@/public/img/banner.png";
import Image from "next/image";

export default async function Banner({ lang }: { lang: Locale }) {
  const { page } = await getDictionary(lang);

  return (
    <section
      style={{
        background: `url(${banner.src})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12">
            <h5>Hello, world! Full width Hero-unit header</h5>
            <p>
              This is a template for a simple marketing or informational
              website. It includes a large callout called the hero unit and
              three supporting pieces of content. Use it as a starting point to
              create something more unique.
            </p>
            <p>
              <a href="#" className="btn btn-primary btn-large">
                Learn more »
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
