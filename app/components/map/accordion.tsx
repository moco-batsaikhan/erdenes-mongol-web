"use client";
import React, { useEffect, useState } from "react";
import Loader from "../Loader/Loader";

const Accordion = ({ data }: { data: any }) => {

    const [activePanel, setActivePanel] = useState('panelsStayOpen-collapseOne');

  const togglePanel = (panelId: any) => {
    setActivePanel(activePanel === panelId ? null : panelId);
  };

  return (
    <>
    {data ? (
    <div className="accordion" id="accordionPanelsStayOpenExample">
    {data.map((item: any, index: any) => (
        <div className="accordion-item" key={index}>
            <h2 className="accordion-header">
                <button
                    className={`accordion-button ${activePanel === `panelsStayOpen-collapse-${index}` ? '' : 'collapsed'}`}
                    type="button"
                    onClick={() => togglePanel(`panelsStayOpen-collapse-${index}`)}
                    aria-expanded={activePanel === `panelsStayOpen-collapse-${index}` ? 'true' : 'false'}
                    aria-controls={`panelsStayOpen-collapse-${index}`}
                >
                    {item.name}
                </button>
            </h2>
            <div
                id={`panelsStayOpen-collapse-${index}`}
                
                className={`accordion-collapse  ${activePanel === `panelsStayOpen-collapse-${index}` ? 'show ' : 'collapse'}`}
            >
                <div className="accordion-body">
                    {item.description}
                </div>
            </div>
        </div>
    ))}
</div>
    ) : (
        <Loader/>
      )}
    </>
  );
};

export default Accordion;
