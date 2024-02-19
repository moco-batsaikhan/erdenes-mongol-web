import Image from "next/image";
import { title } from "process";
import { WhatInfoType_2 } from "./whatType";
export default function WhatWeDo_2({ name, des }: WhatInfoType_2) {
  return (
    <div>
      <div className="gird grid-cols-2 pt-5">
        <div className="sermons-thumb relative">
          <div className="contact-box b-radius-24">
            <div className="f-box c-page typo-white">
              <div className="feature-icon margin-bottom-10">
                <i className="ti-email"></i>
              </div>
              <div className="feature-content">
                <div className="feature-title">
                  <h5 className="mb-2">{name}</h5>
                </div>
                {des?.map((item, index) => {
                  return (
                    <ul
                      key={`ul key ${index}`}
                      className="ml-10 list-disc leading-6 text-gray"
                    >
                      <li key={`li key${index}`}>{item}</li>
                    </ul>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*  */}

      {/*  */}
    </div>
  );
}
