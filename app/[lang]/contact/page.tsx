
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import 'bootstrap/dist/css/bootstrap.css';
import '../main-styles/style.css'
import '../main-styles/color-styles.css'
import Image from 'next/image';
import Link from 'next/link';
import banner from '../../../public/img/cover.png'
import React from 'react';
import GoogleMap from '../components/google-map/google-map';

export default async function ContactUs({
  params: { lang }
}: {
  params: { lang: Locale }
}) {
  const { page } = await getDictionary(lang)

  return (
    <>
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
            <div className="page-title-wrap typo-white">
                <div className="page-title-wrap-inner section-bg-img" >
                    <div className="container">
                        <div className="row text-center">
                            <div className="col-md-12">
                                <div className="page-title-inner">
                                    <div id="breadcrumb" className="breadcrumb">
                                        <Link href={`/${lang}`}>Home</Link>
                                        <span>Contact Us</span>
                                    </div>
                                    <h1 className="page-title mb-0">Contact Us</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <section id="contact-section" className="contact-section pad-bottom-none">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-4 mb-lg-0 mb-4">
									<div className="contact-box b-radius-24">
										<div className="f-box c-page text-center typo-white">
											<div className="feature-icon margin-bottom-10">
												<i className="ti-location-pin"></i>
											</div>
											<div className="feature-content">
												<div className="feature-title">
													<h5 className=" mb-2">Our Location</h5>
												</div>
												<p className="contact-box-text mb-0">684 West College St. Sun City, United States America.</p>
											</div>											
										</div>
									</div>
                                </div>
                                <div className="col-lg-4 mb-lg-0 mb-4">
                                    <div className="contact-box b-radius-24">
										<div className="f-box c-page text-center typo-white">
											<div className="feature-icon margin-bottom-10">
												<i className="ti-headphone-alt"></i>
											</div>
											<div className="feature-content">
												<div className="feature-title">
													<h5 className="mb-2">Phone Number</h5>
												</div>
												<a href="tel:(+55)654-545-5418">(+55) 654 - 545 - 5418</a>
												
												<a href="tel:(+55)654-545-1235">(+55) 654 - 545 - 1235</a>
											</div>											
										</div>
									</div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="contact-box b-radius-24" >
										<div className="f-box c-page text-center typo-white">
											<div className="feature-icon margin-bottom-10">
												<i className="ti-email"></i>
											</div>
											<div className="feature-content">
												<div className="feature-title">
													<h5 className="mb-2">Email Address</h5>
												</div>
												<a href="mailto:info@example.com">info@example.com</a>
												
												<a href="mailto:info@zegen.com">info@zegen.com</a>
											</div>											
										</div>
									</div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="contact-form-section form-with-img">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8 pe-0">                                    
                                    <div className="contact-form-4 bg-white">
                                        <div className="contact-form-wrap">
                                            <form id="contact-form" className="contact-form" action="inc/function.php" encType="multipart/form-data">
                                                <div className="row">
                                                    <div className="col-md-12">
                                                        <div className="form-group">
                                                            <input id="name" className="form-control" name="name" placeholder="Name" data-bv-field="name" type="text" />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <div className="form-group">
                                                            <input id="email" className="form-control" name="email" placeholder="Email" data-bv-field="email" type="email"/>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <div className="contact-message">
                                                            <div className="form-group">
                                                                <textarea id="message" className="form-control textarea"  name="message" placeholder="Your Message" data-bv-field="message"></textarea>
                                                            </div>
                                                        </div>                                                        
                                                        <button type="submit" id="contact-submit" className="btn btn-default mt-0 theme-btn">Send Now</button>
                                                    </div>
                                                </div>
                                                <span className="clearfix"></span>
                                            </form>
                                            <p id="contact-status-msg" className="hide"></p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4 pad-none">
                                    <div className="contact-img">
                                        <Image  src={banner} className="img-fluid" alt="Contact Map" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className="contact-map pad-top-none">
						<div className="container">
                            <div className="row">
                                <div className="col-md-12"> 
                                    <div className="container-fluid pad-none">
										<div className="contact-map">
									        <GoogleMap/>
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
    </>
  )
}