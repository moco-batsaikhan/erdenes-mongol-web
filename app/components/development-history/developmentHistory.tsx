'use client'
import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "../Loader/Loader";


export default function History({
  baseURL
}: {
  baseURL: string | undefined;
}) 

{

  const [data, setData] = useState<any | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `${baseURL}/api/development-history`
      );
      setData(response.data.data);
    };

    fetchData();
  }, []);

    return  (
        <>
        <div className="timeline">
        <div className="timeline-line"></div>
        {data ? (
        <div>
          {data.map((item: any) => (
            <div className="timeline-item" key={item.id}>
              <div className="pin">
                  <div className="hole"></div>
              </div>
              <div className="timeline-content">
                <div className="timeline-year">{item.year}</div>
                {Object.values(item.data).map((data: any, index: number) =>(
                    <div className="mt-3" key={index}>
                        <div className="timeline-month">{data.Month} сар</div>
                        <div className="timeline-description">{data.description}.</div>
                    </div>
                  ))}
              </div>
            </div>
        ))}
        </div>
        ) : (
          <Loader/>
        )}
      </div>

      </>
    ) 
}