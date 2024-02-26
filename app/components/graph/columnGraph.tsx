'use client'
import React, { useState, useEffect } from 'react';
import { Column } from '@ant-design/plots';

interface GraphRendererProps {
  data: any;
}

const DemoColumnGraph: React.FC<GraphRendererProps> =({data}) => {
  // const [data, setData] = useState<any[]>([]);

  // useEffect(() => {
  //   asyncFetch();
  // }, []);

  // const asyncFetch = () => {
  //   fetch('https://gw.alipayobjects.com/os/antfincdn/PC3daFYjNw/column-data.json')
  //     .then((response) => response.json())
  //     .then((json) => setData(json))
  //     .catch((error) => {
  //       console.log('fetch data failed', error);
  //     });
  // };

  const config = {
    data,
    xField: 'city',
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
