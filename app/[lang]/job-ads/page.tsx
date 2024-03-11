import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import axios from "axios";
import './style.css'
import React from 'react';
import { Key } from "react";
import Link from "next/link";
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import Pagination from '@/app/components/pagination/pagination'
import Loader from '@/app/components/Loader/Loader';
import AdBody from '@/app/components/adBody';
type Props = {
	params: { lang: Locale },
	searchParams: { [key: string]: string | string[] | undefined },
}


export default async function JobAds(props: Props) {
	const searchParams = props.searchParams;
	const lang = props.params.lang;
	const currentPage = searchParams.page ? searchParams.page as any : 1;
	const { page, buttons } = await getDictionary(lang)
	return (
		<div className="page-wrapper">
			<div className="page-wrapper-inner">
				<AdBody lang={lang} page={page} baseURL={process.env.BACKEND_URL} currentPage={currentPage} buttons={buttons}/>
			</div>
		</div>
	);
};

