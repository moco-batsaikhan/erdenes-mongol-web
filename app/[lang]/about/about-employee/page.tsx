import { Locale } from '@/i18n.config'
import { getDictionary } from '@/lib/dictionary'
import './style.css'
import React, { Key } from 'react';
import TitleBanner from '@/app/components/page-title-banner/titleBanner'
import axios from 'axios';
import Loader from '@/app/components/Loader/Loader';
import Pagination from '@/app/components/pagination/pagination';



type Props = {
  params: { lang: Locale },
  searchParams: { [key: string]: string | string[] | undefined },
}

export default async function AboutEmployee(props:Props) {
  const lang = props.params.lang;
  const { page,buttons } = await getDictionary(lang);
  const currentPage = props.searchParams.page ? props.searchParams.page as any : 1;
  const res = await axios.get(`${process.env.BACKEND_URL}/api/employees/list/0?page=${currentPage}&lang=${lang}`);
  const data: any = res.data.data;
  const PageSize = Math.ceil(res.data.count / res.data.pagesize);

  return (
    <div className="page-wrapper">
      <div className="page-wrapper-inner">
        <TitleBanner lang={lang} title={page['about-employees'].title} />

        <div className="content-wrapper pad-none">
          <div className="content-inner">
            <section id="team-section" className="team-section pad-top-120 pad-bottom-70">
              <div className="container">
                <div className="row">
                  <div className="col-md-12">
                    <div className='center table-responsive' >
                      <table className="table">

                        <thead className="employee-table table-light">
                          <tr>
                            <th scope="col">#</th>
                            <th scope="col">{page.about.employees.department}</th>
                            <th scope="col">{page.about.employees.division}</th>
                            <th scope="col">{page.about.employees.names}</th>
                            <th scope="col">{page.about.employees.email}</th>
                            <th scope="col">{page.about.employees.number}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data ? (
                            data.map(
                              (item: any, index: Key | null | number|undefined) => (
                                <tr key={index}>
                                  <th scope="row">{parseInt(index+"")+1}</th>
                                  <td>{item.department}</td>
                                  <td>{item.division}</td>
                                  <td>{item.name}</td>
                                  <td>{item.email}</td>
                                  <td>234</td>
                                </tr>
                              ))
                          ) : (
                            <Loader />
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                    <Pagination currentPage={currentPage} totalPages={PageSize} buttons={buttons} />
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

