import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import '../../main-styles/style.css'
import '../../main-styles/color-styles.css'
import './style.css'
import React from 'react';
import Cover from '../../../../public/img/cover.png'
import TitleBanner from '../../components/page-title-banner/titleBanner'
import axios from 'axios'

export default async function AboutEmployee({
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
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                  <div className='center'>
                  <table className="table">

                  <thead className="employee-table table-light">
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">First</th>
                      <th scope="col">Last</th>
                      <th scope="col">Handle</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                  <thead className="employee-table table-light">
                    <tr>
                      <th scope="col">#</th>
                      <th scope="col">First</th>
                      <th scope="col">Last</th>
                      <th scope="col">Handle</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                  </table>

                  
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

