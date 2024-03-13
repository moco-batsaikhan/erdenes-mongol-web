import { Locale } from "@/i18n.config";
import { getDictionary } from "@/lib/dictionary";
import "./style.css";
import React, { Key } from "react";
import TeamBody from "@/app/components/abTeamBody";

export default async function AboutTeam({
  params: { lang },
}: {
  params: { lang: Locale };
}) {

  const { page } = await getDictionary(lang);

  return (
    <>
      <TeamBody page={page} lang={lang} baseURL={process.env.BACKEND_URL}/>
    </>
  );
}
