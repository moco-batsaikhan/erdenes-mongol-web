'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import TitleBanner from '@/app/components/page-title-banner/titleBanner';
import axios from 'axios'
import Loader from '@/app/components/Loader/Loader';
import AbTeam from '../[lang]/about/about-team/ab-team';

interface ContactBodyProps {
    lang: Locale;
    baseURL: string | undefined;
    page: any
}

const ContactBody: React.FC<ContactBodyProps> = ({ lang, baseURL, page }) => {
    const [data, setData] = useState<any>(null);
    

    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/contact?lang=${lang}`
            );
            console.log(response.data.contact)
            setData(response.data.contact);
        };

        fetchData();
    }, [lang, baseURL]);


    if (!data) {
        return (
            <div className="page-wrapper">
                <div className="row">
                    <div className="col-md-12">
                        <Loader />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <>
            <section id="contact-section" className="contact-section pad-bottom-none">
                <div className="container t">
                    <div className="row margin-bottom-30 table-contact">
                        <div className="col-lg-4 mb-lg-0 mb-4 ">
                            <div className=" b-radius-24 contact-box">
                                <div className="f-box c-page text-center typo-white">
                                    <div className="feature-icon margin-bottom-10">
                                        <i className="ti-location-pin"></i>
                                    </div>
                                    <div className="feature-content">
                                        <div className="feature-title">
                                            <h5 className=" mb-2">{page.contact.address}</h5>
                                        </div>
                                        <p className="contact-box-text mb-0">{data.address}</p>
                                    </div>											
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 mb-lg-0 mb-4  ">
                            <div className="b-radius-24 contact-box">
                                <div className="f-box c-page text-center typo-white">
                                    <div className="feature-icon margin-bottom-10">
                                        <i className="ti-headphone-alt"></i>
                                    </div>
                                    <div className="feature-content">
                                        <div className="feature-title">
                                            <h5 className="mb-2">{page.contact.phone}</h5>
                                        </div>
                                        <p className="contact-box-text mb-0">{data.phone}</p>
                                    </div>											
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 ">
                            <div className=" b-radius-24 contact-box" >
                                <div className="f-box c-page text-center typo-white">
                                    <div className="feature-icon margin-bottom-10">
                                        <i className="ti-email"></i>
                                    </div>
                                    <div className="feature-content">
                                        <div className="feature-title">
                                            <h5 className="mb-2">{page.contact.email}</h5>
                                        </div>
                                        <a href="mailto:info@example.com" ><p className="contact-box-text mb-0">{data.email}</p></a>
                                        
                                    </div>											
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ContactBody