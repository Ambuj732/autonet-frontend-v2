import React, { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
const HexagonChart = () => {
  const chartRef = useRef(null);
  const legendLabelColors = ["rgb(255, 99, 132)", "rgb(255, 159, 64)", "rgb(255, 205, 86)", "rgb(75, 192, 192)", "rgb(54, 162, 235)", "rgb(153, 102, 255)", "rgb(201, 203, 207)", "rgb(54, 162, 88)"];

  useEffect(() => {
    // Define the custom plugin outside of the useEffect hook
    const hexagonPlugin = {
      id: 'hexagonPlugin',
      afterDraw: function (chart) {
        // ... (the rest of the custom plugin code)
      },
    };

    // Register the plugin with the Chart object
    Chart.register(hexagonPlugin);

    // Destroy existing chart if it exists
    if (chartRef.current) {
      chartRef.current.destroy();
    }

    // Chart creation code
    const data = {
      labels: ["aaaaaaaa", "bbbbbbbb", "cccccccc", "dddddddd", "eeeeeeee", "ffffffff"],
      datasets: [
          {
              data: [80, 40, 54, 62, 71, 45],
              backgroundColor: ["rgba(255, 99, 132, 0.5)", "rgba(255, 159, 64, 0.5)", "rgba(255, 205, 86, 0.5)", "rgba(75, 192, 192, 0.5)", "rgba(54, 162, 235, 0.5)", "rgba(153, 102, 255, 0.5)", "rgba(201, 203, 207, 0.5)", "rgba(54, 162, 88, 0.5)"],
              datalabels: {
                 formatter: (value, context) => value + '%',
                 color: "#ffffff"
              },
          }
          
      ]
  }

    const options = {
      layout: {
        padding: 0
      },
      scales: {
          r: {
              angleLines: {
                  display: true
              },
              ticks: {
                  display: false
              },
              pointLabels: {
                display: false
              }
          }
      },
      scale: {
          min: 0,
          max: 100
      },
      
     tooltips: {
        enabled: false
     },
      plugins: {
        legend: {
          display: false
       },
          labels: {
            arc: true,
            fontColor: '#000',
            position: 'outside',
            fontSize: 14,
            render: (args) => args.dataset.helper ? args.label : '',
            fontColor: (args) => legendLabelColors[args.index] 
          }
      }
  };

    const ctx = document.getElementById('hexagonChart').getContext('2d');
    chartRef.current = new Chart(ctx, {
      type: 'polarArea',
      data: data,
      plugins: [ChartDataLabels],
      options: options,
    });

    // Cleanup function to destroy the chart when the component unmounts
    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, []);

  return <canvas id="hexagonChart" width="200" height="200"></canvas>;
};

export default HexagonChart;
