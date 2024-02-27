'use client'
import React, { useEffect, useState } from 'react';
import DemoOrganizationGraph from '@/app/components/graph/organizationGraph';
import { FlowAnalysisGraph } from '@ant-design/graphs';
import DemoFlowAnalysisGraph from '@/app/components/graph/flowAnalystGraph';
import DemoLineGraph from '@/app/components/graph/lineGraph';
import DemoColumnGraph from '@/app/components/graph/columnGraph';
import DemoPie from '@/app/components/graph/pieChart';
import DemoDualAxesGraph from '@/app/components/graph/dualAxesGraph';
import DemoGaugeGraph from '@/app/components/graph/caugeGraph';
import DemoTreemapGraph from '@/app/components/graph/treeMapGraph';

interface GraphRendererProps {
  graphType: string;
  graphData: any;
}

const GraphRenderer: React.FC<GraphRendererProps> = ({ graphType, graphData }) => {
  // const [data, setData] = useState<any>(null);

  // useEffect(() => {
  //   switch (graphType) {
  //     case 'DemoOrganizationGraph':
  //       // setData(data);
  //       break;
  //     case 'DemoFlowAnalysisGraph':
  //       // setData(data);
  //       break;
  //     default:
  //       break;
  //   }
  // }, [graphType]);

  switch (graphType) {
    case 'LineGraph':
      return <DemoLineGraph data={graphData} />;
    // case 'OrganizationGraph':
    //   return <DemoOrganizationGraph  />;
    // case 'FlowAnalysisGraph':
    //   return <DemoFlowAnalysisGraph />;
    case 'ColumnGraph':
      return <DemoColumnGraph data={graphData} />;
    case 'DonutGraph':
      return <DemoPie data={graphData} />;
    case 'DualAxesGraph':
      return <DemoDualAxesGraph data={graphData} />;
    case 'CaugeGraph':
      return <DemoGaugeGraph data={graphData}/>;
    case 'TreemapGraph':
      return <DemoTreemapGraph item={graphData}/>;
    default:
      return null;
  }
};

export default GraphRenderer;
