import Image from "next/image";
import { title } from "process";
import { WhatInfoType } from "./whatType";
export default function whatWeDo({
  title,
  image,
  description,
  button,
}: WhatInfoType) {
  return (
    <div>
      <div className="item container row rounded  ">
        {/*Blog Inner*/}
        <div className="blog-inner ">
          {/*Media*/}
          <div className="media  list-post border  rounded ">
            <div className="blog-thumb ">
              <Image
                src={image}
                className="img-fluid  rounded"
                width={210}
                height={310}
                alt="blog-img"
              />
            </div>
            <div className="media-body pad-tb-20 p-4 ">
              <div className="top-meta mb-2">
                <h6 className="margin-bottom-10">{title}</h6>
              </div>
              <div className="blog-title">
                <p className="margin-bottom-10">
                  <a href="blog-single.html" className="blog-name">
                    {description}
                  </a>
                </p>
              </div>
              <div className="post-meta bottom-meta ">
                <div className="sermon-link ">
                  <a
                    target="_blank"
                    href="sermon-details.html"
                    className="link theme-color"
                  >
                    {button}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*Blog Inner Ends*/}
      </div>
    </div>
  );
}
