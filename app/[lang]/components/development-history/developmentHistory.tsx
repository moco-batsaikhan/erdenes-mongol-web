'use client'

import { Key } from "react";

export default function History(){

    const historyData = [
        { year: 2000,data: [{month: 1, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."},{month: 3, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}]  },
        { year: 2001,data: [{month: 1, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}]  },
        { year: 2005,data: [{month: 1, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}]  },
        { year: 2010,data: [{month: 1, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}]  },
        { year: 2015,data: [{month: 1, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}]  },
        { year: 2020,data: [{month: 1, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}, {month: 7, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}, {month: 9, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}, {month: 11, description: "Засгийн газрын 266 дугаар тогтоол, ТӨХ-ны 52 дугаар тогтоолоор “Эрдэнэс Монгол” ХХК байгуулагдав."}]  }

      ];

    return  (
        <>
        <div className="timeline">
        <div className="timeline-line"></div>
        {historyData.map(({ year, data }) => (
          <div className="timeline-item" key={year}>
            <div className="pin">
                 <div className="hole"></div>
            </div>
            <div className="timeline-content">
              <div className="timeline-year">{year}</div>
              {data.map((item, index: Key | null | undefined) =>(
                <div key={index} className="mt-3">
                    <div className="timeline-month">{item.month} сар</div>
                    <div className="timeline-description">{item.description}.</div>
                </div>
                
              ))}
            </div>
          </div>
        ))}
      </div>

      </>
    ) 
}