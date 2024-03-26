import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import type { Metadata, ResolvingMetadata } from 'next'
import React from 'react';
import "./style.css"
import ProjectBody from '@/app/components/projectBody';



const baseURL= process.env.BACKEND_URL

type Props = {
    params: { projectId: string, lang: string }
    searchParams: { [key: string]: string | string[] | undefined }
  }
   
  export async function generateMetadata(
    { params, searchParams }: Props,
    parent: ResolvingMetadata
  ): Promise<Metadata> {
    const id = params.projectId

    const product = await fetch(`${baseURL}/api/map-data/${id}?lang=${params.lang}`).then((res) => res.json())
    const previousImages = (await parent).openGraph?.images || []
   
    return {
      openGraph: {
        images: [product.data.imageUrl, ...previousImages],
        title: "Төсөл хөтөлбөр",
        description: product.data.description,
        url: `https://www.erdenesmongol.mn/${params.lang}/projects/${id}`,
      },
    }
  }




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
