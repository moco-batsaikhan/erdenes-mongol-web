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

const maxWidth = 650;
const maxHeight = 1100;
const minHeight = 550;

type PDFFile = string | File | null;

const Page = React.forwardRef(
  (
    { pageNumber, width, height }: { pageNumber: any; width: any; height: any },
    ref
  ) => {
    return (
      <div ref={ref as React.RefObject<HTMLDivElement>}>
        <ReactPdfPage pageNumber={pageNumber} width={width} height={height} />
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
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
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

  const goToPrevPage = () =>
    setPageNumber(pageNumber - 1 <= 1 ? 1 : pageNumber - 1);

  const goToNextPage = () =>
    setPageNumber(pageNumber + 1 >= numPages ? numPages : pageNumber + 1);
  return (
    <div className="mb-2 mt-2">
      <div className="Example__container">
        <div className="Example__container__document" ref={setContainerRef}>
          {numPages ? (
            <nav className="d-flex justify-content-center">
              <ul className="pagination " style={{}}>
                <li className="page-item">
                  <button className="page-link" onClick={goToPrevPage}>
                    <i className="ti-angle-left"></i>
                  </button>
                </li>
                <li className="page-item px-3 pt-2">
                  <p>
                    Page {pageNumber} of {numPages}
                  </p>
                </li>
                <li className="page-item">
                  <button className="page-link" onClick={goToNextPage}>
                    <i className="ti-angle-right"></i>
                  </button>
                </li>
              </ul>
            </nav>
          ) : (
            ""
          )}

          <Document
            file={file}
            onLoadSuccess={onDocumentLoadSuccess}
            options={options}
          >
            <Page
              pageNumber={pageNumber}
              height={getHeight(containerWidth)}
              width={
                containerWidth ? Math.min(containerWidth, maxWidth) : maxWidth
              }
            />
          </Document>
          {numPages ? (
            <nav className="d-flex justify-content-center">
              <ul className="pagination " style={{}}>
                <li className="page-item">
                  <button className="page-link" onClick={goToPrevPage}>
                    <i className="ti-angle-left"></i>
                  </button>
                </li>
                <li className="page-item px-3 pt-2">
                  <p>
                    Page {pageNumber} of {numPages}
                  </p>
                </li>
                <li className="page-item">
                  <button className="page-link" onClick={goToNextPage}>
                    <i className="ti-angle-right"></i>
                  </button>
                </li>
              </ul>
            </nav>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
};

FlipBook.displayName = "FlipBook";
Page.displayName = "FlipBookPage";

export default FlipBook;
