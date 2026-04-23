import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { IoCloseCircleOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";

const MapNotification = ({
  openTire,
  setOpenTire,
  vinRealTimeData,
  hoveredVehicle,
}) => {
  const { t } = useTranslation();

  return (
    <>
      <Transition.Root show={openTire} as={Fragment}>
        <Dialog as="div" className="relative z-[100]" onClose={setOpenTire}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
          </Transition.Child>

          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <Dialog.Panel className="relative transform overflow-hidden rounded-[30px] bg-white dark:bg-[#222222] text-left shadow-xl transition-all sm:my-8 w-full sm:w-[50%] sm:p-[20px_20px_20px_24px] ">
                  <div>
                    <div className="flex justify-end">
                      <IoCloseCircleOutline
                        onClick={() => setOpenTire(false)}
                        className="text-[#5DA3E9] cursor-pointer text-[30px]"
                      />
                    </div>
                    {/* </div> */}
                    <div>
                      <div className="flex mt-[10px] justify-between items-center">
                        <div className="flex items-center gap-[30px] w-full">
                          <div className="flex justify-between items-center w-full border-b border-b-[#f2efef]">
                            <div>
                              <h1 className="font-normal text-[17px] text-[#000] dark:text-white">
                                {t("Fuel Efficiency")}: {" "}
                                {hoveredVehicle?.fuelEfficiency?.toFixed(2)} %
                              </h1>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex mt-[10px] justify-between items-center">
                        <div className="flex items-center gap-[30px] w-full">
                          <div className="flex justify-between items-center w-full border-b border-b-[#f2efef]">
                            <h1 className="font-normal text-[17px] text-[#000] dark:text-white">
                              {t("Maintain the vehicle average speed of")}{" "}
                              {vinRealTimeData?.speed} {t("mph, and save up to")}{" "}
                              $ {vinRealTimeData?.fleet_Speeding_saving_data}{" "}
                              {t("in next 1000 miles.")}
                            </h1>
                          </div>
                        </div>
                      </div>
                      <div className="flex mt-[10px] justify-between items-center">
                        <div className="flex items-center gap-[30px] w-full">
                          <div className="flex justify-between items-center w-full border-b border-b-[#f2efef]">
                            <div>
                              <h1 className="font-normal text-[17px] text-[#000] dark:text-white">
                                {t(
                                  "Don´t leave the vehicle idle for more than"
                                )}{" "}
                                {vinRealTimeData?.idleTime.toFixed(2)}{" "}
                                {t("mins, it may cost")} ${" "}
                                {vinRealTimeData?.fleet_Idling_Saving_data}
                              </h1>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex mt-[10px] justify-between items-center">
                        <div className="flex items-center gap-[30px] w-full">
                          <div className="flex justify-between items-center w-full border-b border-b-[#f2efef]">
                            <div>
                              <h1 className="font-normal text-[17px] text-[#000] dark:text-white">
                                {t("Increase the tire pressure by")} {t("FL")}-
                                {vinRealTimeData?.fl}, {t("FR")}-
                                {vinRealTimeData?.fr}, {t("RR")}-
                                {vinRealTimeData?.rr}, {t("RL")}-
                                {vinRealTimeData?.rl}, {t("you may save up to")}{" "}
                                ${" "}
                                {
                                  vinRealTimeData?.fleet_Tire_Pressure_Saving_data
                                }{" "}
                                {t("in next 1000 miles.")}
                              </h1>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </>
  );
};
export default MapNotification;
