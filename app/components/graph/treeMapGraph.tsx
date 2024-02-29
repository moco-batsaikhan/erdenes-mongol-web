'use client'

import { useState, useEffect } from 'react';
import { Treemap } from '@ant-design/plots';

interface GraphRendererProps {
  item: any;
}

const DemoTreemapGraph: React.FC<GraphRendererProps> = ({item}) => {
  const data = {
    name: 'root',
    children: item
   
  };


  const config = {
    data,
    colorField: 'name',
    color: ['#FFD331', '#00B0B0', '#00BFF3', '#FF2E00'],
  };

  return <Treemap {...config} />;
};

export default DemoTreemapGraph;
