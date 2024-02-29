'use client'

import React from 'react';
import ReactDOM from 'react-dom';
import { DualAxes } from '@ant-design/plots';

interface GraphRendererProps {
  data: any;
}

const DemoDualAxes: React.FC<GraphRendererProps> =({data}) => {
  const config: any = {
    data: [data, data],
    xField: 'time',
    yField: ['value', 'count'],
    geometryOptions: [
      {
        geometry: 'column',
        pattern: {
          type: 'line',
        },
      },
      {
        geometry: 'line',
        lineStyle: {
          lineWidth: 2,
        },
      },
    ],
  };
  return <DualAxes {...config} />;
};

export default DemoDualAxes;
