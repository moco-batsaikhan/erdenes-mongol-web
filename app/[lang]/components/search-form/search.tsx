import React from 'react';
import './style.css'

export default function Search (){

    return  (
        <div className="widget search-widget">
            <div className="search-form-wrapper">
                <form className="search-form" role="search">
                    <div className="input-group add-on">
                        <input className="form-control" placeholder="Search for.." name="srch-term" type="text"/>
                        <div className="input-group-btn">
                            <button className="btn btn-default search-btn" type="submit"><i className="ti-arrow-right"></i></button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    ) 
}