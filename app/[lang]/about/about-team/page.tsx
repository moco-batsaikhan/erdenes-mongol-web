import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import "./style.css";
import React, { Key } from "react";
import axios from "axios";
import TitleBanner from "@/app/components/page-title-banner/titleBanner";
import Loader from "@/app/components/Loader/Loader";
import AbTeam from "./ab-team";

export default async function AboutTeam({
  params: { lang },
}: {
  params: { lang: Locale };
}) {


  const { page } = await getDictionary(lang);

  const res = await axios.get(`${process.env.BACKEND_URL}/api/employees/list/1?lang=${lang}`);
  const data: any = res.data.data;

  return (
    <>
      <div className="page-wrapper">
        <div className="page-wrapper-inner">
          <TitleBanner lang={lang} title={page["about-team"].title} />

          <div className="content-wrapper pad-none">
            <div className="content-inner">
              <section
                id="team-section"
                className="team-section pad-top-120 pad-bottom-70"
              >
                <h2 className="screen-reader-text">Team</h2>
                <div className="container">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="team-main-wrapper team-grid team-style-1">
                        <div className="row">
                          {data ? (
                            <div>
                              <AbTeam page={page} data={data} lang={lang}></AbTeam>
                            </div>
                          ) : (
                            <Loader />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
