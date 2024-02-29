'use client'
import React, { useState, useEffect } from 'react';
import { Column } from '@ant-design/plots';

interface GraphRendererProps {
  data: any;
}

const DemoColumnGraph: React.FC<GraphRendererProps> =({data}) => {

  const config = {
    data,
    xField: 'name',
    yField: 'value',
    seriesField: 'type',
    isGroup: true,
    columnStyle: {
      radius: [20, 20, 0, 0],
    },
  };

  return <Column {...config} />;
};

export default DemoColumnGraph;
