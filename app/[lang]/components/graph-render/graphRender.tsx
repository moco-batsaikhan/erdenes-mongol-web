'use client'

import React, { useEffect, useState } from 'react';
import DemoOrganizationGraph from '../../components/graph/organizationGraph';
import { FlowAnalysisGraph } from '@ant-design/graphs';
import DemoFlowAnalysisGraph from '../../components/graph/flowAnalystGraph';
import DemoLineGraph from '../../components/graph/lineGraph';
import DemoColumnGraph from '../../components/graph/columnGraph';
import DemoPie from '../../components/graph/pieChart';
import DemoDualAxesGraph from '../../components/graph/dualAxesGraph';
import DemoGaugeGraph from '../../components/graph/caugeGraph';
import DemoTreemapGraph from '../../components/graph/treeMapGraph';

interface GraphRendererProps {
    graphType: string;
}

const GraphRenderer: React.FC<GraphRendererProps> = ({ graphType }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Fetch or prepare data based on graphType
    switch (graphType) {
      case 'DemoOrganizationGraph':
        // Example: Fetch data for DemoOrganizationGraph
        // setData(data);
        break;
      case 'DemoFlowAnalysisGraph':
        // Example: Fetch data for DemoFlowAnalysisGraph
        // setData(data);
        break;
      // Add cases for other content types as needed
      default:
        break;
    }
  }, [graphType]); // Re-run effect if graphType changes

  // Render component based on graphType and data
  switch (graphType) {
    case 'DemoOrganizationGraph':
      return <DemoOrganizationGraph  />;
    case 'DemoFlowAnalysisGraph':
      return <DemoFlowAnalysisGraph  />;
    case 'DemoLineGraph':
      return <DemoLineGraph  />;
    case 'DemoColumnGraph':
      return <DemoColumnGraph  />;
    case 'DemoPie':
      return <DemoPie  />;
    case 'DemoDualAxesGraph':
      return <DemoDualAxesGraph  />;
    case 'DemoGaugeGraph':
      return <DemoGaugeGraph  />;
    case 'DemoTreemapGraph':
      return <DemoTreemapGraph  />;
    default:
      return null;
  }
};

export default GraphRenderer;
