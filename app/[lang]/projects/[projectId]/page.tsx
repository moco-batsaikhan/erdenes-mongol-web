import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import React from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'
import { format } from "date-fns";
import "./style.css"
import Loader from '@/app/components/Loader/Loader';
import ProjectBody from '@/app/components/projectBody';

export default async function ProjectDetail({
    params: { lang, projectId }
}: {
    params: { lang: Locale, projectId: string }
}) {
    const { page } = await getDictionary(lang)

    return (
        <>
           <ProjectBody lang={lang} projectId={projectId} baseURL={process.env.BACKEND_URL} page={page}/>
        </>
    )
}
