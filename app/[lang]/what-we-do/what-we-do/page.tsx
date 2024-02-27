import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";

import { WhatInfoData, WhatInfoDataList } from "../what-we-do/data";
import WhatWeDo from "../../components/what-we-do/what-we-do";
import WhatWeDo_2 from "../../components/what-we-do/what-we-do-2";
// import whatWeDo_2 from "../../components/what-we-do/what-we-do-2";
export default async function AboutWhat({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const { page } = await getDictionary(lang);

  return (
    <div className="page-wrapper">
      <div className="page-wrapper-inner">
        <TitleBanner lang={lang} title={page.what.title} />
        <div className="content-inner">
          <section id="" className="">
            <div className="content-wrapper pad-none">
              <div className="content-inner">

                <div className="container">
                  <div className="containers  justify-center items-center">
                    <p className="  container-fluid grid !max-w-[850px]  ">
                      {page.what.description_1}
                    </p>
                    <p className="pb-10  container-fluid grid !max-w-[850px] ">
                      {page.what.description_2}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2">

                    {WhatInfoData?.map((item: any, index: any) => (
                      <div key={index}>
                        <WhatWeDo
                          title={item.title}
                          image={item.image}
                          description={item.description}
                          button={item.button}
                        />
                      </div>
                    ))}
                  </div>



                  <div className="flex justify-center items-center pt-10">
                    <h1>{page.what.companyActivity.title}</h1>
                  </div>

                  <div className="grid md:grid-cols-2   ">
                    {WhatInfoDataList?.map((item: any, index) => (
                      <div key={index}>
                        <WhatWeDo_2 name={item.name} des={item.des} />
                      </div>
                    ))}
                  </div>

                </div>
                <div className="mt-20">
                  <h2 className=" pb-2 flex  justify-center items-center ">
                    {page.what.success.titie}
                  </h2>
                  <p className=" pb-10  container-fluid grid !max-w-[880px] justify-center items-center">
                    {page.what.success.description}
                  </p>
                </div>
                <div className=" mt-20">
                  <h2 className="pb-2 flex justify-center items-center ">
                    {page.what.strategy.title}
                  </h2>
                  <p className=" container-fluid grid !max-w-[880px] justify-center items-center">
                    {page.what.strategy.description}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
