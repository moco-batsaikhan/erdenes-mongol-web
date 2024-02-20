
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import TitleBanner from '../../components/page-title-banner/titleBanner'
import Cover from '../../../../public/img/cover.png'
import NewsBox from '../../components/news-box/newsBox'
import axios from 'axios';


async function fetchNews() {
	try{
	const res = await axios.get("http://43.231.114.157/api/news/4/1");
	const data: any = res.data.data;
	return data
	} catch(err){
	  console.log(err)
	}
  }

export default async function SectionNews({
  params: { lang }
}: {
  params: { lang: Locale }
}) {
	try {
  const { page } = await getDictionary(lang)

  return (
    <>
     <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <TitleBanner lang={lang} bgImage={Cover} title={page.about.title}/>
            <div className="content-inner">
            <div className="content-wrapper pad-none">
                <div className="content-inner">					
					<section id="blog-section" className="blog-section pad-bottom-70">                    
                        <div className="container">
							<div className="blog-main-wrap blog-grid masonry-grid-default">
								<div className="row">									
									<div className="col-lg-12">
										<div className="row">
											{/* {news.map((item: any) => {
												<div className="col-md-4" key={item.id}>
													<div className="isotope-grid zoom-gallery" data-gutter="30">
														<NewsBox item={item}/>
													</div>
												</div>
											})} */}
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
    </div>
    </>
  )
} catch (error) {
    console.error('Error in SectionNews:', error);
    return <div>Error loading news data</div>;
  }
}