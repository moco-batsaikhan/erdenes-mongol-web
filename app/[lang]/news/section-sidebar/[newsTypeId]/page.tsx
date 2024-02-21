
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
// import '../../../main-styles/style.css'
// import '../../../main-styles/color-styles.css'
import '../style.css'
import React, { Key } from 'react';
import TitleBanner from '../../../components/page-title-banner/titleBanner'
import Cover from '../../../../../public/img/cover.png'
import Search from '@/app/[lang]/components/search-form/search'
import Sidebar from '../../../components/sidebar/sidebar'
// import { useRouter } from 'next/router'
import NewsBox from '../../../components/news-box/newsBox'
import axios from 'axios';


export default async function SectionSidebar({
  params: {lang , newsTypeId}
}: {
  params: {  lang: Locale, newsTypeId: string }
}) {
  const { page } = await getDictionary(lang)

  const res = await axios.get(`http://localhost:3000/api/api/news/${newsTypeId}`);
  const data: any = res.data.data;
  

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
                                    <div className="col-lg-4 pe-5 px-sm-15">
                                        <div className="sidebar right-sidebar">
                                            <Search/>
                                            {/* <Sidebar/> */}
                                        </div>
                                    </div>
									<div className="col-lg-8">
										<div className="row">
                    {data.map((item: any, index: Key | null | undefined) => (
											<div className="col-md-6" key={index}>
												<div className="isotope-grid zoom-gallery" data-gutter="30">
													<NewsBox item={{
                                  createdAt: `${item.createdDate}`,
                                  mnTitle: `${item.title}`,
                                  id: `${item.id}`,
                                  mnHeadline: `${item.headLine}`,
                                  image: `${item.imageUrl}`
                                }}/>
												</div>
											</div>	
                      ))}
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
}