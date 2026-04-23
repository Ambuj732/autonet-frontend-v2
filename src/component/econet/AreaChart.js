import React, { useEffect, useRef, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useDispatch } from "react-redux";
import { getEconetChartData } from "../../redux/action/action";

const AreaChart = ({ type }) => {
  const dispatch = useDispatch();
  const IndexValue = useRef(0);
  const [allData, setAllData] = useState();

  const chartProperties = {
    "money_saving": {
      color: '#85BB65',
      name: 'Money Saving',
      text: 'USD',
      tickAmount: 8
    },
    "fuel_saving": {
      color: '#FDCA40',
      name: 'Fuel Saving',
      text:'Gallons',
      tickAmount: 3
    },
    "energy_saving": {
      color: '#5DA3E9',
      name: 'Energy Saving',
      text:'Kwh',
      tickAmount: 7
    },
    "co2_saving": {
      color: '#1AE8CE',
      name: 'Co2 Saving',
      text:'Kg',
      tickAmount: 8
    },
  };
  useEffect(() => {
    const fetchData = async () => {
      const requestParams = { index: IndexValue.current, params: type };
      try {
        const response = await dispatch(getEconetChartData(requestParams));
        if (response && response?.payload) {
          const responseData = response?.payload?.data;
          setAllData(responseData);
          IndexValue.current = response?.payload?.next_index;
        }
      } catch (error) {
        console.log("🚀 ~ error:", error);
      }
    };

    fetchData();

    const intervalId = setInterval(() => {
      fetchData();
    }, 30000);

    return () => clearInterval(intervalId);
  }, [dispatch]);

  const getChartData = () => {
    const blueZoneEndIndex = 4;
    return {
      chart: {
        type: "areaspline",
        height: 170,
      },
      title: {
        text: null,
      },
      xAxis: {
        title: {
          text: 'Miles',
          style: {
            color: '#B5BFC9',
            fontSize: '10px',
          },
          offsetY: -5,
        },
        categories: ['1000', '2000', '3000', '4000', '5000', '6000'],
        labels: {
          style: {
            colors: '#B5BFC9',
            fontSize: '10px'
          },
          step: 1,
        },
        plotLines: [
          {
            color: 'black',
            dashStyle: 'dash', 
            value: blueZoneEndIndex, 
            width: 1,
            zIndex: 5,
          },
        ],
      },
      yAxis: {
        title: {
          text: chartProperties[type]?.text || "",
          style: {
            color: '#B5BFC9',
            fontSize: '10px',
          },
        },
        labels: {
          style: {
            colors: '#B5BFC9',
            fontSize: '10px'
          },
        },
        tickAmount: chartProperties[type]?.tickAmount || ""
      },
      accessibility: {
        enabled: false,
      },
      legend: {
        enabled: false,
      },
      plotOptions: {
        areaspline: {
          fillOpacity: 0.5,
        },
      },
      credits: {
        enabled: false,
      },
      series: [
        {
          name: chartProperties[type]?.name || "",
          data: Array?.from(allData || [])?.map((value, index) =>
            index === 4
              ? {
                  y: Number(value?.toFixed(2)),
                  dataLabels: {
                    enabled: true,
                    align: 'left',
                    x: -4,
                    y: -4,
                    format: 'forecast',
                    style: {
                      color: '#000000',
                      fontSize: '12px',
                    },
                  },
                }
              : Number(value?.toFixed(2))
          ),
          zoneAxis: 'x',
          zones: [
            {
              value: blueZoneEndIndex,
              color: chartProperties[type]?.color || "",
            },
            {
              color: '#59698b',
            },
          ],
        },
      ],
      // series: [
      //   {
      //     name:chartProperties[type]?.name || "",
      //     data: Array?.from(allData || [])?.map((value) =>
      //       Number(value?.toFixed(2))
      //     ),
      //     zoneAxis: 'x',
      //     zones: [
      //       {
      //         value: blueZoneEndIndex,
      //         color: chartProperties[type]?.color || "",
      //       },
      //       {
      //         color: '#59698b',
      //       },
      //     ],
      //   },
      // ],
    };
  };

  return (
    <div>
      <HighchartsReact highcharts={Highcharts} options={getChartData()} />
    </div>
  );
};

export default AreaChart;