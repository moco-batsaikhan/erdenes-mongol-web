import React from 'react';
import './style.css'


export default function AboutBox (){

    return  (
        <div className="feature-box-wrap about-box relative">
            <div className="feature-box-details">
                <div className="feature-icon margin-bottom-25">
                    <span className="ti-email b-radius-50 d-block"></span>
                </div>
                <div className="feature-content">
                    <div className="feature-title relative margin-bottom-10">
                        <h4>Our Mission</h4>
                    </div>
                    <p className="mb-0">In Zegen you will feel divinity, piety, goodness, faith or right beliefs.</p>
                </div>
            </div>
        </div>
    ) 
}