"use client";
import { useEffect } from "react";
import { Gauge } from "@ant-design/plots";


interface GraphRendererProps {
  data: any;
}

const DemoGaugeGraph: React.FC<GraphRendererProps> = ({data}) => {
  useEffect(() => {
    const container = document.getElementById("container");
    if (container) {
      const config = {
        percent: `${data.percent}`,
        range: {
          ticks: [0, 1 / 3, 2 / 3, 1],
          color: ["#F4664A", "#FAAD14", "#30BF78"],
        },
        indicator: {
          pointer: {
            style: {
              stroke: "#D0D0D0",
            },
          },
          pin: {
            style: {
              stroke: "#D0D0D0",
            },
          },
        },
        statistic: {
          content: {
            style: {
              fontSize: "36px",
              lineHeight: "36px",
            },
          },
        },
      };
      const gauge = new (Gauge as any)(container, config);
      return () => {
        gauge.destroy();
      };
    }
  }, []);

  return <div id="container" />;
};

export default DemoGaugeGraph;
