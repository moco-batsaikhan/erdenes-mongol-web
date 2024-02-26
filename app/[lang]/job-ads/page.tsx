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

export default async function JobAds({
	params: { lang }
}: {
	params: { lang: Locale }
}) {
	const { page } = await getDictionary(lang)
	const PageSize = parseInt(process.env.PAGE_SIZE || '1', 10);
	const res = await axios.get(`${process.env.BACKEND_URL}/api/job-ads?lang=${lang}`);
	const data: any = res.data.data;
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
											<div className="row">
												<div className="col-lg-12">
													<div className="row">
														<div className="col-md-12">

															{data && data.length > 0 ? (
																<div>
																	{data.map(
																		(item: any, index: Key | null | undefined) => (
																			<div className="media sermon-inner margin-bottom-40 pad-tb-none relative" key={index}>

																				<div className="media-body pad-tb-20">
																					<div className="sermon-details">
																						<div className="sermon-title">
																							<h4 className="margin-bottom-10"><a href="#" className="sermon-name">{item.title}</a></h4>
																						</div>
																						<div className="sermon-info mt-2 mb-3 pb-1">
																							<ul>
																								<li>
																									<a href="#"><i className="ti-time me-2"></i>{format(item.applicationDeadline, "yyyy-MM-dd")}</a>
																								</li>
																							</ul>
																						</div>
																						<div className="sermon-excerpt margin-bottom-30">
																							<p>{item.profession}</p>
																						</div>
																					</div>
																					<div className="post-meta bottom-meta margin-top-20">
																						<div className="sermon-link">
																							<Link href={`/${lang}/job-ads/${item.id}`} className="link theme-color">Read More</Link>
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
														<Pagination currentPage={1} totalPages={PageSize} lang={lang} />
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

