import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Gauge } from '@ant-design/plots';
import { Datum } from '@ant-design/graphs';

const DemoGaugeGraph = ({data}: {data:any}) => {
  const config = {
    percent: data[0].percent,
    range: {
      color: '#30BF78',
    },
    indicator: {
      pointer: {
        style: {
          stroke: '#D0D0D0',
        },
      },
      pin: {
        style: {
          stroke: '#D0D0D0',
        },
      },
    },
    axis: {
      label: {
        formatter(v: any) {
          return Number(v) * 100;
        },
      },
      subTickLine: {
        count: 3,
      },
    },
    statistic: {
      content: {
        formatter: ( percent: undefined|Datum) => `Rate: ${(percent?.percent * 100).toFixed(0)}%`,
        style: {
          color: 'rgba(0, 176, 176)',
          fontSize: '48px',
        },
      },
    },
  };
  return <Gauge  {...config} />;
};

export default DemoGaugeGraph;