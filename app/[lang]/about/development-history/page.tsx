import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import Cover from '../../../../public/img/cover.png'
import History from '../../components/development-history/developmentHistory';
import TitleBanner from '../../components/page-title-banner/titleBanner'

export default async function DevelopmentHistory({
    params: { lang }
  }: {
    params: { lang: Locale }
  }) {
    const { page } = await getDictionary(lang)
  return (
    <div className="page-wrapper">
        <div className="page-wrapper-inner">
        <TitleBanner lang={lang} bgImage={Cover} title={page['about-team'].title}/>

        <div className="content-wrapper pad-none">
				<div className="content-inner">
					<section id="team-section" className="team-section pad-top-120 pad-bottom-70">
						<h2 className="screen-reader-text">Team</h2>
						<div className="container">
							<div className="row">
								<div className="col-md-12">
                                    <div className='center'>
                                <History />

                                    </div>
								</div>
							</div>
						</div>
					</section>
				</div>
			</div>
        </div>
    </div>
  );
};

