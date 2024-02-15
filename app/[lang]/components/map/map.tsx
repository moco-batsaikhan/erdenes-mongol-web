"use client";
import React, { useEffect} from 'react';
import * as am4core from "@amcharts/amcharts4/core";
import * as am4maps from "@amcharts/amcharts4/maps";
import am4geodata_mongoliaLow from '@amcharts/amcharts4-geodata/mongoliaLow';
import am4themes_animated from "@amcharts/amcharts4/themes/animated";

const MnMap = () => {

    useEffect(() => {
        am4core.useTheme(am4themes_animated);
    
        const chart = am4core.create('chartdiv', am4maps.MapChart);
    
        chart.geodata = am4geodata_mongoliaLow;
    
        chart.projection = new am4maps.projections.Miller();

        chart.seriesContainer.draggable = false;
        chart.seriesContainer.resizable = false;
        chart.maxZoomLevel = 1;
        chart.minZoomLevel = 1;
        chart.seriesContainer.events.disableType('doublehit');
    
        const polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());
        polygonSeries.useGeodata = true;


        const polygonTemplate = polygonSeries.mapPolygons.template;
        polygonTemplate.fill = am4core.color('#F9F9FB');
        polygonTemplate.stroke = am4core.color('#00B0B0');

        polygonTemplate.events.on('over', (event) => {
          const province = event.target;

          province.fill = am4core.color('#E6ECEC');
        });
        

        polygonTemplate.events.on('out', (event) => {
          const province = event.target;
          province.fill = am4core.color('#F9F9FB'); 
        });
    
    
        const pinSeries = chart.series.push(new am4maps.MapImageSeries());
        const pieTemplate = pinSeries.mapImages.template;
        pieTemplate.propertyFields.latitude = 'latitude';
        pieTemplate.propertyFields.longitude = 'longitude'; 

        const pin = pinSeries.mapImages.template.createChild(am4core.Circle);
        pin.radius = 10; 
        pin.fill = am4core.color('#00B0B0'); 
        pin.stroke = am4core.color('#FFFFFF'); 
        pin.strokeWidth = 4; 

        pin.events.on('over', () => {
          pinSeries.mapImages.template.cursorOverStyle = am4core.MouseCursorStyle.pointer;
        });

        pin.events.on('out', () => {
          pinSeries.mapImages.template.cursorOverStyle = am4core.MouseCursorStyle.default;
        });

        const label = pinSeries.mapImages.template.createChild(am4core.Label);
        label.text = '{name}';
        label.fontSize = 14;
        label.fill = am4core.color('#000');
        label.dy = -30; 
        label.dx = -35; 

        label.cursorOverStyle = am4core.MouseCursorStyle.pointer;
    
        pinSeries.data = [
          {
            name: 'Ulaanbaatar',
            information: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
            type: 'COPPER',
            latitude: 47.9212,
            longitude: 106.9186,
          },
          {
            name: 'Umnugovi aimg',
            information: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
            type: 'GOLD',
            latitude: 43.495696,
            longitude: 103.843960,
          },
        ];

        const pinTooltip = pin.tooltip = new am4core.Tooltip();
        pinTooltip.background.stroke = am4core.color('#000');
        pinTooltip.label.background.fill = am4core.color('#FFFFFF'); 
        pinTooltip.label.fontSize = 15;
        pinTooltip.label.wrap = true;
        pinTooltip.label.maxWidth = 350;
        pinTooltip.label.truncate = false;

        pin.tooltipHTML = `<p style="color: #051C2C; margin-bottom: 0.5%; font-size: 17px; font-weight: 900px;">{name}</p><br><p style="color: #8C979E"; margin-bottom: 1px;>{information}</p><br><b style="color: #00B0B0">Details</b>`;

        pin.events.on('over', () => {
          pinTooltip.hide(0); 
        });
        
        pin.events.on('out', () => {
          pinTooltip.show(); 
        });

        pinTooltip.events.on('hit', (event) => {
          const dataItem = event.target.dataItem;
          if (dataItem) {
            window.open('/details-page?name=' + encodeURIComponent(dataItem.dataContext.name), '_blank');
          }
        });



        return () => {
          chart.dispose();
        };
      }, []);

  return (
    <>
    <div className='container mt-5'>
      <div id="chartdiv" style={{ width: '100%', height: '500px', marginTop: '50px' }} />
      </div>
    </>
  )
  }

export default MnMap;


