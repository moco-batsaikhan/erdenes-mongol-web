import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import axios from "axios";
import './style.css'
import React from 'react';
import { Key } from "react";
import { format } from "date-fns";
import Link from "next/link";
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import Pagination from '@/app/components/pagination/pagination'
import Loader from '@/app/components/Loader/Loader';
// app/posts/page.ts
type Props = {
	params: { lang: Locale },
	searchParams: { [key: string]: string | string[] | undefined },
}


export default async function JobAds(props: Props) {
	const searchParams = props.searchParams;
	const lang = props.params.lang;
	const currentPage = searchParams.page ? searchParams.page as any : 1;
	const { page, buttons } = await getDictionary(lang)
	const res = await axios.get(`${process.env.BACKEND_URL}/api/job-ads?page=${currentPage}&lang=${lang}`);
	const data: any = res.data.data;
	const PageSize = Math.ceil(res.data.count / res.data.pagesize);
	const currentDate = new Date();
	return (
		<div className="page-wrapper">
			<div className="page-wrapper-inner">
				<TitleBanner lang={lang} title={page['job-ads'].title} />

				<div className="content-wrapper pad-none">
					<div className="content-inner">
						<div className="content-wrapper pad-none">
							<div className="content-inner">
								<section id="section-sermon" className="sermon-section">
									<div className="container">
										<div className="sermon-main-wrap sermon-list sermon-grid-2">
											<div className="">
												<div className="">
													<div className="">
														<div className="">

															{data && data.length > 0 ? (
																<div className='row'>
																	{data.map(
																		(item: any, index: Key | null | undefined) => (
																			<div key={index} className='col-md-6'>
																				<div className=" mx-2  media sermon-inner margin-bottom-40 pad-tb-none relative" key={index}>
																					<div className="media-body pad-tb-20">
																						<div className="sermon-details">
																							<div className="sermon-title">
																								<h4 className="margin-bottom-10"><a href="#" className="sermon-name">{item.title}</a></h4>
																							</div>
																							<div className="sermon-info mt-2 mb-3 pb-1">
																								
																										<span className='me-2'>Анкет хүлээн авах эцсийн хугацаа:</span>
																										<a href="#">{format(item.applicationDeadline, "yyyy-MM-dd")}</a>
																										{new Date(item.applicationDeadline) < new Date(currentDate) ? 
																										<div className='closed'>/Хаагдсан</div> 
																										: <div className='open'>/Нээлттэй</div> }
																										
																									{/* </li>
																								</ul> */}
																							</div>
																							<div className="sermon-excerpt margin-bottom-30 ">
																							<ul>
																									<li className='text-cont'>
																										<span>Мэргэжил:</span>
																										<p>{item.profession}</p>
																									</li>
																								</ul>
																								
																							</div>
																						</div>
																						<div className="post-meta bottom-meta margin-top-10">
																							<div className="sermon-link">
																								<Link href={`/${lang}/job-ads/${item.id}`} className="link theme-color">{buttons.more}</Link>
																							</div>
																						</div>
																					</div>
																				</div>
																			</div>
																		)
																	)}
																</div>
															) :
																<Loader />
															}
														</div>
														<Pagination currentPage={currentPage} totalPages={PageSize} buttons={buttons} />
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
		</div>
	);
};

