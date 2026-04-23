import React, { useEffect, useState } from "react";
import Layout from "../component/common/Layout/Layout";
import Header from "../component/common/Header/Header";
import ReactApexChart from "react-apexcharts";
import { Wrapper } from "@googlemaps/react-wrapper";
import BatterynetMap from "./BatterynetMap";
import { UseContextData } from "../context/dateContext";
import { getBatteryNetData } from "../redux/action/action";
import { useDispatch } from "react-redux";
import BatterynetTempratureChart from "../component/baterynet/BatterynetTempratureChart";
import BatterynetChargeChart from "../component/baterynet/BatterynetChargeChart";
import { Progressbar } from "./Progressbar";

const Batterynet = () => {
  const mapKey = process.env.REACT_APP_VITE_MAP_KEY;

  const { selectedVin } = UseContextData();
  const dispatch = useDispatch();

  let vinDataIntervalId = null;

  useEffect(() => {
    if (selectedVin) {
      getBatterynet();
      vinDataIntervalId = setInterval(() => {
        getBatterynet();
      }, 15000);
    }

    return () => {
      if (selectedVin) {
        if (vinDataIntervalId) {
          clearInterval(vinDataIntervalId);
        }
      }
    };
  }, [selectedVin]);

  const [batteryData, setBatteryData] = useState({
    ambientTemperature: 0,
    batteryChargeStart: 0,
    batteryChargeEnd: 0,
    batteryTempStart: 0,
    batteryTempEnd: 0,
    distance: 0,
    previous_duration: 0,
    current_duration: 0,
    cabinTemperature: 0,
    weather: "",
    vehicleId: "",
    startLatLng: {
      lat: 0,
      lng: 0,
    },
    endLatLng: {
      lat: 0,
      lng: 0,
    },
  });

  const getBatterynet = async () => {
    const requestParams = { vehicleId: selectedVin };
    try {
      const response = await dispatch(getBatteryNetData(requestParams));
      const responseData = response?.payload?.data;
      setBatteryData({
        ...batteryData,
        ambientTemperature:
          +responseData?.ambient_temperature_start?.toFixed(1) || 0,
        batteryChargeStart:
          +responseData?.battery_charge_start?.toFixed(2) || 0,
        batteryChargeEnd: +responseData?.battery_charge_end?.toFixed(2) || 0,
        batteryTempStart:
          +responseData?.battery_temperature_start?.toFixed(1) || 0,
        batteryTempEnd: +responseData?.battery_temperature_end?.toFixed(1) || 0,
        distance: +responseData?.distance?.toFixed(1) || 0,
        previous_duration: +responseData?.previous_duration?.toFixed(2) || 0,
        current_duration: +responseData?.current_duration?.toFixed(2) || 0,
        cabinTemperature:
          +responseData?.target_cabin_temperature?.toFixed(1) || 0,
        weather: responseData?.weather || "",
        vehicleId: responseData?.vehicle_id || "",
        startLatLng: {
          lat: responseData?.lat_start,
          lng: responseData?.long_start,
        },
        endLatLng: {
          lat: responseData?.latitude,
          lng: responseData?.longitude,
        },
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const roundValuePre = Math.round(batteryData?.previous_duration);
  const roundValueCur = Math.round(batteryData?.current_duration);

  return (
    <Layout>
      <div className="h-full">
        <Header selectedMenu={(selectedOption) => selectedOption} />
      </div>
      <div className="flex justify-between items-center mt-[26px]">
        <h2 className="text-[#27403F] text-[24px]">Real Time Battery Status</h2>
        <div className="flex items-center gap-2">
          <button className="bg-[#5DA3E9] text-white h-[37px] px-[9px]  flex items-center gap-[8px] justify-center rounded-[6px]">
            <img src="/assets/icons/map.svg" alt="map" />
            Route to Nearest Gas Station
          </button>
          <button className="bg-[#5DA3E9] text-white h-[37px] px-[9px]  flex items-center gap-[8px] justify-center rounded-[6px]">
            Take Action
          </button>
        </div>
      </div>
      <div className="flex items-start gap-[20px] mt-[17px]">
        <div className="flex flex-col gap-[11px]">
          <div className="shadow-[0_0_12px_rgba(0,0,0,0.05)] bg-white p-[29px_24px_19px_30px]  max-w-[225px] min-h-[190px]  w-full">
            <div className="flex items-center gap-[5px]">
              <img src="/assets/icons/map-trip.svg" alt="map-trip" />
              <p className="text-[rgb(44,46,67)] text-[20px]">Trip Number</p>
            </div>
            <div className="flex items-center gap-[23px]">
              <div className="flex flex-col items-center">
                <p className="text-[#23B0E7] text-[17px]">7</p>
                <p className="text-[#23B0E7] text-[17px]">Jobs done</p>
              </div>
              <h1 className="text-[#2C2E43] text-[48px] font-bold">8</h1>
            </div>
          </div>
          <div className="shadow-[0_0_12px_rgba(0,0,0,0.05)] bg-white p-[31px_29px_12px_21px] max-w-[225px] min-h-[190px] w-full relative">
            <div className="flex items-center gap-[5px]">
              <p className="text-[#2C2E43] font-light text-[20px]">
                Vehicle <br /> Id
              </p>
              <img
                src="/assets/images/truck.png"
                alt="truck"
                className="absolute top-0 right-[-10px]"
              />
            </div>
            <h1 className="text-[#2C2E43] text-[18px] font-bold mt-[29px] leading-[28px] text-center">
              {batteryData?.vehicleId}
            </h1>
          </div>
          <div className="shadow-[0_0_12px_rgba(0,0,0,0.05)] bg-white p-[31px_29px_12px_15px] max-w-[225px] w-full relative">
            <div className="flex items-center gap-[5px]">
              <p className="text-[#2C2E43] font-light text-[20px]">
                Battery <br /> Id
              </p>
              <img
                src="/assets/images/battery.png"
                alt="truck"
                className="absolute top-[5px] right-[-10px]"
              />
            </div>
            <h1 className="text-[#2C2E43] text-[36px] font-bold mt-[30px] leading-[28px] text-center">
              1273
            </h1>
          </div>
          {/*  */}
          <div className="shadow-[0_0_12px_rgba(0,0,0,0.05)] bg-white p-[17px_29px_3px_15px] max-w-[225px] w-full relative">
            <div className="battery-pro">
              <Progressbar
                value={batteryData?.batteryChargeStart * 100}
                className="w-[120px] mx-auto h-auto"
              />
            </div>
            <h1 className="text-[#2C2E43] text-[20px] font-normal mt-[12px] leading-[28px] text-center">
              State of Health (SoH){" "}
            </h1>
          </div>
        </div>

        <div className="w-full">
          <div className="rounded-[8px] bg-[linear-gradient(78.88deg,rgba(255,255,255,0.8)6.84%,rgba(255,255,255,0)49.62%,rgba(255,255,255,0.8)89.42%)] border-[#fff] border-[1px] backdrop-blur-15 w-full chart-datas">
            <BatterynetChargeChart />
          </div>

          {/*  */}
          <div className="flex gap-5 bg-blue-gray-100 p-[0px_25px] rounded-[8px] my-[10px] h-[365px]">
            <div className="flex flex-col items-stretch h-auto py-[18px]">
              <div className="bg-[#fff] flex flex-col   rounded-[8px] p-[5px_20px]  min-w-[300.66px] min-h-[110px]">
                <div className="my-auto mx-auto">
                  <h6 className="text-[#010101] text-[18px] font-normal ">
                    Ambient Temperature
                  </h6>
                  <div className="flex gap-[10px] justify-center">
                    <img
                      className="w-[29.79px] h-[29.79px]"
                      src="/assets/icons/temperature.svg"
                      alt="temperature"
                    />
                    <h1 className="text-[#010101] text-[24px] font-extrabold ">
                      {batteryData?.ambientTemperature}ºC
                    </h1>
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-[16.42px]">
                <img className="h-[65px]" src="assets/icons/Group.svg" alt="" />
              </div>
              <div className="bg-[#fff] flex rounded-[8px] p-[5px_20px]  min-w-[300.66px] min-h-[110px]">
                <div className="flex gap-[10px] my-auto mx-auto">
                  <img
                    className="w-[29.79px] h-[29.79px]"
                    src="/assets/icons/temperature2.svg"
                    alt=""
                  />
                  <h1 className="text-[#010101] text-[18px] font-normal">
                    {batteryData?.weather}
                  </h1>
                </div>
              </div>
            </div>

            {/*  */}
            <div className="flex-1 py-2">
              <div className="flex justify-between">
                <div className="w-[109.24px]">
                  <h4 className="text-[#2C2E43] text-[12px] text-center">
                    Initial Battery Temp
                  </h4>

                  <div className="w-[109.24px] h-[33.46px] relative bg-[#71BB6F]  rounded-l-full">
                    <div className="absolute z-10 border-[1px] border-white -left-2 top-0 w-[33.46px] h-[33.46px] grid place-content-center rounded-full bg-[#71BB6F]">
                      <img
                        className="object-cover w-full "
                        src="assets/icons/temp1.svg"
                        alt=""
                      />
                    </div>
                    <h1 className="text-[#FFF] font-bold text-center py-1">
                      {batteryData?.batteryTempStart}º C
                    </h1>
                  </div>
                </div>

                <div className="w-[109.24px] ">
                  <h4 className="text-[#2C2E43] text-[12px] text-center">
                    Battery Temp
                  </h4>

                  <div className="w-[109.24px] h-[33.46px] relative bg-[#F18822] rounded-r-full">
                    <div className="absolute z-10 border-[1px] border-white -right-2 top-0 w-[33.46px] h-[33.46px] grid place-content-center rounded-full bg-[#F18822]">
                      <img
                        className="object-cover w-full "
                        src="assets/icons/temp1.svg"
                        alt=""
                      />
                    </div>
                    <h1 className="text-[#FFF] font-bold text-center py-1">
                      {batteryData?.batteryTempEnd}º C
                    </h1>
                  </div>
                </div>
              </div>

              <div className="h-[235px] my-[5px]">
                <Wrapper apiKey={mapKey} libraries={["places"]}>
                  <BatterynetMap batteryData={batteryData} />
                </Wrapper>
              </div>

              <div className="flex justify-between">
                <div className="w-[109.24px]">
                  <h4 className="text-[#2C2E43] text-[12px] text-center">
                    Initial Charge
                  </h4>

                  <div className="w-[109.24px] h-[33.46px] relative bg-[#70B96E] rounded-l-full">
                    <div className="absolute z-10 border-[1px] border-white -left-2 top-0 w-[33.46px] h-[33.46px] grid place-content-center rounded-full bg-[#70B96E]">
                      <img
                        className="object-cover w-full "
                        src="assets/icons/temp2.svg"
                        alt=""
                      />
                    </div>
                    <h1 className="text-[#FFF] font-bold text-center py-1">
                      {batteryData?.batteryChargeStart * 100} %
                    </h1>
                  </div>
                </div>

                <div className="w-[109.24px]">
                  <h4 className="text-[#2C2E43] text-[12px] text-center">
                    End Charge
                  </h4>

                  <div className="w-[109.24px] h-[33.46px] relative bg-[#E52530] rounded-r-full">
                    <div className="absolute z-10 border-[1px] border-white -right-2 top-0 w-[33.46px] h-[33.46px] grid place-content-center rounded-full bg-[#E52530]">
                      <img
                        className="object-cover w-full "
                        src="assets/icons/temp2.svg"
                        alt=""
                      />
                    </div>
                    <h1 className="text-[#FFF] font-bold text-center py-1">
                      {batteryData?.batteryChargeEnd * 100} %
                    </h1>
                  </div>
                </div>
              </div>
            </div>

            {/*  */}
            <div className="py-[18px]">
              <div className="bg-[#fff]  rounded-[8px] p-[5px_20px] flex flex-col     min-w-[300.66px] h-[110px]">
                <div className="flex gap-[10px] my-2 ">
                  <img
                    className="w-[29.79px] h-[29.79px]"
                    src="/assets/icons/loction.svg"
                    alt="temperature"
                  />
                  <div>
                    <h1 className="text-[#010101] text-[18px] font-normal">
                      Distance Traveled
                    </h1>
                    <h2 className="text-center text-[10px]">9-10-2023</h2>
                  </div>
                </div>

                <div className="flex gap-4 justify-center">
                  <div className="text-center">
                    <h2 className="font-bold text-[10px]">Current Trip</h2>
                    <h3 className="text-[12px] font-bold">
                      {batteryData?.previous_duration} miles
                    </h3>
                    <h4 className="text-[10px]">0h:{roundValuePre} min</h4>
                  </div>

                  <div className="text-center">
                    <h2 className="font-bold text-[10px]">Whole Day</h2>
                    <h3 className="text-[12px] font-bold">
                      {batteryData?.current_duration} miles
                    </h3>
                    <h4 className="text-[10px]">0h:{roundValueCur} min</h4>
                  </div>
                </div>
              </div>

              <div className="flex justify-center py-[16.42px]">
                <img className="h-[65px]" src="assets/icons/Group2.svg" />
              </div>

              <div className="bg-[#fff]  rounded-[8px] p-[5px_20px] flex flex-col   min-w-[300.66px] h-[110px]">
                <div className="my-auto">
                  <div className="flex gap-[10px] mb-[4px] items-center ">
                    <img
                      className="w-[29.79px] h-[29.79px]"
                      src="/assets/icons/clock.svg"
                    />
                    <h1 className="text-[#010101] text-[18px] font-normal">
                      Total Driving Time
                    </h1>
                  </div>
                  <h1 className="text-[20px] font-bold ml-8">
                    0 hours {roundValueCur} min
                  </h1>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="rounded-[8px] bg-[linear-gradient(78.88deg,rgba(255,255,255,0.8)6.84%,rgba(255,255,255,0)49.62%,rgba(255,255,255,0.8)89.42%)] border-[#fff] border-[1px] backdrop-blur-15 w-full chart-datas">
              <BatterynetTempratureChart />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Batterynet;
