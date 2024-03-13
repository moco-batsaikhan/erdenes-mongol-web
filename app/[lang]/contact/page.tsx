
import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import Image from 'next/image';
import banner from '@/public/img/cover.png'
import React from 'react';
import GoogleMap from '@/app/components/google-map/google-map';
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import ContactForm from '@/app/components/contact-form/ContactForm';
import ContactBody from '@/app/components/contactBody';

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
            <TitleBanner title={page.contact.title} lang={lang} page={page} baseURL={process.env.BACKEND_URL}/>

            <div className="content-wrapper pad-none">
                <div className="content-inner">
                    <ContactBody baseURL={process.env.BACKEND_URL} lang={lang} page={page}/>
                    <section className="contact-form-section form-with-img">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8 pe-0">                                    
                                    <div className="contact-form-4 bg-white">
                                        <ContactForm baseURL={process.env.BACKEND_URL} lang={lang}/>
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