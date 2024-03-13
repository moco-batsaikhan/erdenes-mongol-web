'use client'
import { Locale } from '@/i18n.config'
import { Key, useEffect, useState } from "react";
import axios from 'axios'
import Loader from '@/app/components/Loader/Loader';
import Pagination from './pagination/pagination';

interface EmployeeBodyProps {
    lang: Locale;
    baseURL: string | undefined;
    page: any,
    buttons: any,
    currentPage: any
}

const EmployeeBody: React.FC<EmployeeBodyProps> = ({ lang, baseURL, page, currentPage, buttons }) => {
    const [data, setData] = useState<any>(null);
    const [pageSize, setPageSize] = useState<any>(null);

    
    useEffect(() => {
        const fetchData = async () => {
            const response = await axios.get(
                `${baseURL}/api/employees/list/0?page=${currentPage}&lang=${lang}`
            );
            setPageSize( Math.ceil(response.data.count / response.data.pagesize))

            setData(response.data.data);
            
        };

        fetchData();
    }, [lang, baseURL, currentPage]);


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

    console.log('page', pageSize)
    console.log('page 2', currentPage)



    const startIndex = (currentPage - 1) * 30;

    return (
        <>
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
                                <th scope="row">{startIndex + parseInt(index+'') + 1}</th>
                                <td>{item.department}</td>
                                <td>{item.division}</td>
                                <td>{item.name} </td>
                                <td> <a href={`mailto:${item.email}`}  >
                                {item.email}
                                </a></td>
                                <td>{item.phone}</td>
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
                <Pagination currentPage={currentPage} totalPages={pageSize} buttons={buttons} />
            </div>
        </section>
        </>
    )
}

export default EmployeeBody