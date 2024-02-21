
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import TitleBanner from '../../components/page-title-banner/titleBanner'
import Cover from '../../../../public/img/cover.png'
import GraphRenderer from '../../components/graph-render/graphRender';
import axios from 'axios'
import { format } from "date-fns";
import FlipBook from '../../components/pdfFlipbook/pdfFlipbook'
import ImageSliderComponent from '../../components/imageSliderComponent/imageSliderComponent'

interface HtmlRendererProps {
    htmlContent: string;
  }

export default async function SectionNews({
    params: {lang , newsId}
  }: {
    params: {  lang: Locale, newsId: string }
  }) {
  const { page } = await getDictionary(lang)

  const res = await axios.get(`http://localhost:3000/api/api/newsDetail/${newsId}`);
  console.log()
  const item: any = res.data.news;
console.log("item", item)

  
  return (
    <>
     <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <TitleBanner lang={lang} bgImage={Cover} title={item.title}/>
        </div>
    </div>
    <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <section id="single-sermon" className="single-sermon pad-bottom-80">
                        <div className="container">
                            <div className="single-sermon-wrap">
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="zoom-gallery">
                                            <div className="sermons-thumb relative">
                                                <a className="popup-img" href="images/sermons/sermon-single.jpg" title="Single Sermon">
                                                    <img src={item.imageUrl} className="img-fluid single-sermon-img b-radius-10" width="1170" height="694" alt="sermons-img" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-12">
										<div className="sermon-view-wrapper">
											<div className="row">
												<div className="col-md-6 newsDate">
                                                    {format(item.createdDate, "yyyy-MM-dd") }
												</div>
												<div className="col-md-6">
													<ul className="sermon-tool-list text-right">
														<li>
															<a href="images/sermons/sample-audio.mp3" className="sermon-audio-link" title="Audio" download><i className="ti-headphone"></i></a>
														</li>														
														<li>
															<a href="images/sermons/sample-pdf.pdf" className="sermon-pdf-link" title="PDF" download><i className="ti-book"></i></a>
														</li>
														<li>
															<a href="#" className="sermon-download-all" title="Download All"><i className="ti-download" aria-hidden="true"></i></a>
														</li>
													</ul>
												</div>
											</div>
										</div>
                                        <div className='col-md-12'>
                                            <div className='contentContainer' >
                                            {item.content.map((item: any) => (
                                                <div key={item.id}>
                                                    {item.type == "CK_EDITOR"
                                                        ? <div dangerouslySetInnerHTML={{ __html: item.body }} />
                                                    : item.type == "PDF"  
                                                        ? <div className='full-width'><FlipBook pdfURL={item.pdfFileUrl}/></div>
                                                    : item.type == "SLIDE"  
                                                        ? <ImageSliderComponent imageURLs={item.imageFileUrl}/>
                                                    : item.type == "JSON"
                                                        ? <GraphRenderer graphType={item.graphType} graphData={item.file}/>
                                                    : ""}
                                                </div>
                                            ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
    </>
  )
}