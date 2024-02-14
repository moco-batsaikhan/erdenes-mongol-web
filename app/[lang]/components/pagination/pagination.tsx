import React from 'react';
import './style.css'


export default function Pagination (){

    return  (
       <div className="col-lg-12">
            <div className="post-pagination-wrap margin-top-30">
                <ul className="nav pagination post-pagination justify-content-center test-pagination">
                    <li className="nav-item active"><span className="active">01</span></li>
                    <li className="nav-item"><a href="#">02</a></li>
                    <li className="nav-item"><a href="#">03</a></li>
                    <li className="nav-item"><a href="#" className="next-page" title="next">Next</a></li>
                    <li className="nav-item"><a href="#" className="last-page" title="last">Last</a></li>
                </ul>
            </div>
        </div>
    ) 
}