import React from 'react';
import './style.css'



export default function Loader (){

    return  (
       <div className="col-lg-12">
            <div className="post-pagination-wrap margin-top-30">
                <div className="text-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </div>
        </div>
    ) 
}