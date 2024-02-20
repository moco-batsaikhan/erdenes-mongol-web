import React from 'react';
import './style.css'
import Link from 'next/link';

interface NewsBoxProps {
    item: {
        createdAt: string;
        mnTitle: string;
        id: string;
        mnHeadline: string;
    };
}


const NewsBox: React.FC<NewsBoxProps> = ({ item }) => {

    return  (
        <div className="isotope-item">
        <div className="blog-style-1">
            <div className="blog-inner">
                <div className="blog-thumb relative">
                    <img src="images/blog/blog-masonry/blog8.jpg" className="img-fluid" width="1170" height="694" alt="blog-img" />
                    <div className="top-meta">
                        <ul className="top-meta-list">
                        <li><div className="post-date"><a href="#"><i className="ti-calendar"></i> {item.createdAt}</a></div></li>
                        </ul>
                    </div>
                </div>
                <div className="blog-details">
                    <div className="blog-title">
                        <h4 className="margin-bottom-10">{item.mnTitle}</h4>
                    </div>
                    <div className="post-desc mt-2">
                        <div className="blog-link">
                            <Link href={`/news/${item.id}`}  target="_blank" className="link font-w-500">Read More</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    ) 
}

export default NewsBox;