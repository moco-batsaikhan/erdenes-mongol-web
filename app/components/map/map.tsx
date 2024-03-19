"use client";
import React, { useEffect } from "react";
import * as am4core from "@amcharts/amcharts4/core";
import * as am4maps from "@amcharts/amcharts4/maps";
import am4geodata_mongoliaLow from "@amcharts/amcharts4-geodata/mongoliaLow";
import am4themes_animated from "@amcharts/amcharts4/themes/animated";
import { Locale } from "@/i18n.config";

const MnMap = ({ data, lang, page }: { data: any, lang: Locale, page: any }) => {

  useEffect(() => {
    am4core.useTheme(am4themes_animated);

    const chart = am4core.create("chartdiv", am4maps.MapChart);

    chart.geodata = am4geodata_mongoliaLow;

    chart.projection = new am4maps.projections.Miller();

    chart.seriesContainer.draggable = false;
    chart.seriesContainer.resizable = false;
    chart.maxZoomLevel = 1;
    chart.minZoomLevel = 1;
    chart.seriesContainer.events.disableType("doublehit");
    chart.svgContainer? chart.svgContainer.hideOverflow = false : ''

    const polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());
    polygonSeries.useGeodata = true;

    const polygonTemplate = polygonSeries.mapPolygons.template;
    polygonTemplate.fill = am4core.color("#F9F9FB");
    polygonTemplate.stroke = am4core.color("#00B0B0");

    polygonTemplate.events.on("over", (event) => {
      const province = event.target;

      province.fill = am4core.color("#E6ECEC");
    });

    polygonTemplate.events.on("out", (event) => {
      const province = event.target;
      province.fill = am4core.color("#F9F9FB");
    });

    const pinSeries = chart.series.push(new am4maps.MapImageSeries());
    const pieTemplate = pinSeries.mapImages.template;
    pieTemplate.propertyFields.latitude = "latitude";
    pieTemplate.propertyFields.longitude = "longitude";

    const pin = pinSeries.mapImages.template.createChild(am4core.Circle);
    pin.radius = 10;
    pin.fill = am4core.color("#D99029");
    pin.stroke = am4core.color("#FFFFFF");
    pin.strokeWidth = 4;
    pinSeries.mapImages.template.cursorOverStyle =
        am4core.MouseCursorStyle.pointer;

    const label = pinSeries.mapImages.template.createChild(am4core.Label);
    label.text = "{name}";
    label.fontSize = 14;
    label.fontWeight = "bold"
    label.fill = am4core.color("#000");
    label.dy = -35;
    label.dx = -35;

    pinSeries.data = data;

    const pinTooltip = (pin.tooltip = new am4core.Tooltip());
    pinTooltip.background.stroke = am4core.color("#000");
    pinTooltip.label.background.fill = am4core.color("#FFFFFF");
    pinTooltip.label.fontSize = 15;

    pinTooltip.label.interactionsEnabled = true;
    pinTooltip.keepTargetHover = true;
    
    
    pinTooltip.show();
    pinTooltip.background.strokeWidth = 1;
    pinTooltip.background.stroke = am4core.color("#8C979E");
    pinTooltip.background.fill = am4core.color("transparent"); 
    pinTooltip.background.strokeOpacity = 0;
    pinTooltip.getFillFromObject = false; 
    pinTooltip.background.strokeWidth = 0; 
    pinTooltip.background.adapter.add("cornerRadius", (cornerRadius, target) => {
      return 100; 
    });

    const dropShadowFilter = new am4core.DropShadowFilter();
    dropShadowFilter.opacity = 0.2;
    dropShadowFilter.dx = 0;
    dropShadowFilter.dy = 2;
    dropShadowFilter.blur = 8;
    dropShadowFilter.color = am4core.color("#636363");
    pinTooltip.background.filters.push(dropShadowFilter);


    pin.tooltipHTML = `
      <div style="padding: 10px 0; width: 600px; z-index: 10000; position: relative;" >
        <p style="color: #051C2C; margin-bottom: 10px; padding: 0 20px; font-size: 17px; font-weight: 700px; font-family: '__Roboto_792391', '__Roboto_Fallback_792391';">{name}</p>
        <pre style="color: #8C979E; margin: 0px; padding: 0 25px; font-size: 14px; font-weight: 400; line-height: 24px; font-family: '__Roboto_792391', '__Roboto_Fallback_792391'; color: #8C979E; text-wrap: wrap;">{description}</pre>
        <a id="redirectButton" style="margin-top: 10px; padding: 0 25px; background: none; font-weight: 500; line-height: 16x; font-size: 15px; color: #00B0B0; border: none; cursor: pointer; text-wrap: wrap; font-family: '__Roboto_792391', '__Roboto_Fallback_792391';"> <u>${page.home.projects.detail}</u></a>
      </div>
    `;

    pinTooltip.events.on("hit", (event: any) => {
      const dataItem = event.target.dataItem;
      if (dataItem) {
        const id = dataItem.dataContext.id;
        window.location.href = `/${lang}/projects/${id}`; // Redirect using window.location.href
      }
    });

    // pinTooltip.events.on("hit", (event: any) => {
    //   const dataItem = event.target.dataItem;
    //   if (dataItem) {
    //     const name = encodeURIComponent(dataItem.dataContext.name);
    //     router.push(`/${lang}/projects/${dataItem.dataContext.id}`,  "_self");
    //   }
    // });

    pieTemplate.events.on("hit", (event: any) => {
      const dataItem = event.target.dataItem;
      am4core.MouseCursorStyle.default;
      if (dataItem) {
        window.open(`/${lang}/projects/${dataItem.dataContext.id}`, "_self");
      }
    });
    

    return () => {
      chart.dispose();
    };
  }, [data]);

  return (
    <>
      <div className="container mt-5" style={{zIndex: 10000000}}>
        <div
          id="chartdiv"
          className="mapCont"
          style={{ width: "100%", height: "600px", marginTop: "50px"}}
        />
      </div>
    </>
  );
};

export default MnMap;
