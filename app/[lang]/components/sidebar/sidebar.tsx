'use client'
import axios from "axios";

export default async function Sidebar(){
    const res = await axios.get("http://43.231.114.157/api/section");
    const data: any = res.data.data;

    return  (
        <>
            <div className="widget category-widget">
                <div className="widget-title">
                    <h3 className="title">Компанийн бүтэц</h3>
                </div>
                <ul className="category-list">
                    <li className="cat-item">
                        <a href="#">Chartiy</a>
                    </li>
                    <li className="cat-item">
                        <a href="#">Faithful</a>
                    </li>
                    <li className="cat-item">
                        <a href="#">Jesus Love</a>
                    </li>
                    <li className="cat-item">
                        <a href="#">Prayer</a>
                    </li>
                    <li className="cat-item">
                        <a href="#">Sermon</a>
                    </li>
                </ul>
            </div>
      </>
    ) 
}