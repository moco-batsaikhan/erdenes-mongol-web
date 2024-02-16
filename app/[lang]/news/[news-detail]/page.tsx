
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import TitleBanner from '../../components/page-title-banner/titleBanner'
import Cover from '../../../../public/img/cover.png'


interface HtmlRendererProps {
    htmlContent: string;
  }

  const historyData = [
    {
        "id": 5,
        "enTitle": "Laws and legal acts enforced by \"Erdenes Mongolia\" LLC",
        "mnTitle": "“Эрдэнэс Монгол” ХХК-ийн мөрдөж буй хууль тогтоомж, эрх зүйн актууд",
        "cnTitle": "“额尔登斯蒙古”有限责任公司执行的法律和法律行为",
        "isSpecial": true,
        "createdAt": "2024-01-05T00:00:00+00:00",
        "updatedAt": "2024-01-05T00:00:00+00:00",
        "imageUrl": "6597b22b5b6fc113603043.jpeg",
        "mnHeadline": "“Эрдэнэс Монгол” ХХк-ийн мөрдөж буй хууль тогтоомж,  эрх зүйн актууд",
        "enHeadline": "Laws and legal acts enforced by \"Erdenes Mongolia\" LLC",
        "cnHeadline": "“额尔登斯蒙古”有限责任公司执行的法律和法律行为",
        "active": true,
        "redirectType": "",
        "processType": "CREATED"
    }
];

export default async function SectionNews({
  params: { lang }
}: {
  params: { lang: Locale }
}) {
  const { page } = await getDictionary(lang)

  return (
    <>
     <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <TitleBanner lang={lang} bgImage={Cover} title={page.about.title}/>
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
                                                    <img src="images/sermons/sermon-single.jpg" className="img-fluid single-sermon-img b-radius-10" width="1170" height="694" alt="sermons-img" />
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row">
                                    <div className="col-md-12">
										<div className="sermon-view-wrapper">
											<div className="row">
												<div className="col-md-6">
													<ul className="sermon-play-list">
														<li>
                                                            {}
														</li>
														
													</ul>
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
                                        <p className="margin-bottom-15">Our team of regulars and part-time volunteers is committed to helping others. Our ministries provide sensible solutions for the people. Mauris id enim id purus ornare tincidunt. Aenean vel consequat risus. Proin viverra nisi at nisl imperdiet auctor. Donec ornare, est sed tincidunt placerat, sem mi suscipit mi, at varius enim sem at sem. Fusce tempus ex nibh, eget vulputate ligula ornare eget. Nunc facilisis erat at ligula blandit tempor. Pellentesque elit arcu, finibus ut rutrum vel, dapibus eget nisi. Suspendisse at venenatis arcu, et accumsan ante.congue ut faucibus et, mattis in ante.</p>
										<p className="margin-bottom-30">God comes to us in free and undeserved favor in the person of Jesus Christ who lived, died, and rose for us that we might belong to God and serve Christ in the world. Following Jesus, Presbyterians are engaged in the world… Presbyterians affirm that God comes to us with…</p>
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