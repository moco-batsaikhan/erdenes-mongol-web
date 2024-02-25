"use client";
import { OrganizationGraph } from "@ant-design/graphs";

interface GraphRendererProps {
  data: any;
}

const DemoOrganizationGraph : React.FC<GraphRendererProps> = ({data}) => {
  
  return (
    <OrganizationGraph
      data={data}
      nodeCfg={{
        style: (node: any) => {
          return node.id === "joel"
            ? {
                fill: "#91d5ff",
                stroke: "#91d5ff",
              }
            : {};
        },
        label: {
          style: (node: any, group: any, type: any) => {
            const styles: any = {
              icon: {
                width: 32,
                height: 32,
              },
              title: {
                fill: "#fff",
              },
              name: {
                fill: "#fff",
              },
            };
            return node.id === "joel" ? styles[type] : {};
          },
        },
      }}
    />
  );
};

export default DemoOrganizationGraph;
