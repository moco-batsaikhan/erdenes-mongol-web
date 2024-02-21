"use client";
import { useCallback, useState } from "react";
import { useResizeObserver } from "@wojtekmaj/react-hooks";
import { pdfjs, Document, Page as ReactPdfPage } from "react-pdf";
import React from "react";
import HTMLFlipBook from "react-pageflip";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

import "./pdfFlipbook.css";

import type { PDFDocumentProxy } from "pdfjs-dist";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.js",
  import.meta.url
).toString();

const options = {
  cMapUrl: "/cmaps/",
  standardFontDataUrl: "/standard_fonts/",
};

const resizeObserverOptions = {};

const maxWidth = 800;
const maxHeight = 1100;
const minHeight = 550;

type PDFFile = string | File | null;

const Page = React.forwardRef(
  ({ pageNumber, width }: { pageNumber: any; width: any }, ref) => {
    return (
      <div ref={ref as React.RefObject<HTMLDivElement>}>
        <ReactPdfPage pageNumber={pageNumber} width={width} />
      </div>
    );
  }
);

const getHeight = (currentWith: number) => {
  var height = maxHeight;

  if (currentWith < 426) {
    height = minHeight;
  } else if (currentWith < 769 && currentWith > 426) {
    height = 1000;
  }

  return height;
};

const FlipBook = ({ pdfURL }: { pdfURL: string }) => {
  const [file, setFile] = useState<PDFFile>(pdfURL);
  const [numPages, setNumPages] = useState<number>();
  const [containerRef, setContainerRef] = useState<HTMLElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(1);
  const [containerHeight, setContainerHeight] = useState<number>();

  const onResize = useCallback<ResizeObserverCallback>((entries) => {
    const [entry] = entries;

    if (entry) {
      setContainerWidth(entry.contentRect.width);
      setContainerHeight(entry.contentRect.height);
    }
  }, []);

  useResizeObserver(containerRef, resizeObserverOptions, onResize);

  function onDocumentLoadSuccess({
    numPages: nextNumPages,
  }: PDFDocumentProxy): void {
    setNumPages(nextNumPages);
  }

  return (
    <div className="Example">
      <div className="Example__container">
        <div className="Example__container__document" ref={setContainerRef}>
          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            options={options}
          >
            <HTMLFlipBook
              width={
                containerWidth ? Math.min(containerWidth, maxWidth) : maxWidth
              }
              style={{ padding: 0 }}
              height={getHeight(containerWidth)}
              maxHeight={maxHeight}
              minHeight={minHeight}
              maxWidth={maxWidth}
              minWidth={0}
              startPage={0}
              size={"fixed"}
              drawShadow={false}
              flippingTime={0}
              usePortrait={false}
              startZIndex={0}
              autoSize={false}
              maxShadowOpacity={0}
              showCover={false}
              mobileScrollSupport={false}
              clickEventForward={false}
              useMouseEvents={false}
              swipeDistance={0}
              showPageCorners={false}
              disableFlipByClick={false}
              className={""}
            >
              {Array.from(new Array(numPages), (el, index) => (
                <Page
                  key={`page_${index + 1}`}
                  pageNumber={index + 1}
                  width={
                    containerWidth
                      ? Math.min(containerWidth, maxWidth)
                      : maxWidth
                  }
                />
              ))}
            </HTMLFlipBook>
          </Document>
        </div>
      </div>
    </div>
  );
};

FlipBook.displayName = "FlipBook";
Page.displayName = "FlipBookPage";

export default FlipBook;
