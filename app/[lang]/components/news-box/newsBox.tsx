import React from 'react';
import './style.css'


export default function NewsBox (){

    return  (
        <div className="isotope-item">
        <div className="blog-style-1">
            <div className="blog-inner">
                <div className="blog-thumb relative">
                    <img src="images/blog/blog-masonry/blog8.jpg" className="img-fluid" width="1170" height="694" alt="blog-img" />
                    <div className="top-meta">
                        <ul className="top-meta-list">
                        <li><div className="post-date"><a href="#"><i className="ti-calendar"></i> Apr 19, 2019</a></div></li>
                        </ul>
                    </div>
                </div>
                <div className="blog-details">
                    <div className="blog-title">
                        <h4 className="margin-bottom-10"><a href="blog-single.html" className="blog-name">Families During National Adoption Month</a></h4>
                    </div>
                    <div className="post-desc mt-2">
                        <div className="blog-link">
                            <a target="_blank" href="#" className="link font-w-500">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    ) 
}