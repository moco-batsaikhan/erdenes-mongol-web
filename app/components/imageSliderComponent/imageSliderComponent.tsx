"use client";
import React from "react";
import "./imageSliderComponent.css";
import Inline from "yet-another-react-lightbox/plugins/inline";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/plugins/thumbnails.css";

import "yet-another-react-lightbox/styles.css";
import Lightbox from "yet-another-react-lightbox";

const ImageSliderComponent = (imageURLs: { imageURLs: string[] }) => {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  const toggleOpen = (state: boolean) => () => setOpen(state);

  const updateIndex = ({ index: current }: { index: number }) =>
    setIndex(current);

  const slides = imageURLs.imageURLs.map((item) => ({
    src: item,
  }));
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-12">
          <div className="" style={{cursor:"pointer"}}>
            <Lightbox
              index={index}
              slides={slides}
              plugins={[Inline]}
              on={{
                view: updateIndex,
                click: toggleOpen(true),
              }}
              carousel={{
                padding: 0,
                spacing: 0,
                imageFit: "cover",
              }}
              inline={{
                style: {
                  width: "100%",
                  maxWidth: "900px",
                  aspectRatio: "3 / 2",
                  margin: "0 auto",
                },
              }}
            />

            <Lightbox
              open={open}
              plugins={[Thumbnails]}
              close={toggleOpen(false)}
              index={index}
              slides={slides}
              on={{ view: updateIndex }}
              animation={{ fade: 0 }}
              controller={{ closeOnPullDown: true, closeOnBackdropClick: true }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSliderComponent;
