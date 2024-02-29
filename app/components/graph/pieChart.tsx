'use client'

import React from 'react';
import { Pie } from '@ant-design/plots';

interface GraphRendererProps {
  data: any;
}

const DemoPie: React.FC<GraphRendererProps> =({data}) =>  {

  

  const config = {
    appendPadding: 10,
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: {
      layout: { type: 'pie-outer' },
    },
    interactions: [
      {
        type: 'element-active',
      },
    ],
  };

  return <Pie {...config} />;
};

export default DemoPie;
