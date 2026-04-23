import { Transition } from '@headlessui/react'
import { Dialog } from '@material-tailwind/react'
import React, { Fragment, useState } from 'react'
import { IoCloseCircleOutline } from 'react-icons/io5'

const MapView = () => {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <Transition.Root show={open} as={Fragment}>
        <Dialog as="div" className="relative z-[100]" onClose={setOpen}>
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
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
                <Dialog.Panel className="relative transform overflow-hidden rounded-[8px] bg-white text-left shadow-xl transition-all sm:my-8 w-full sm:w-[50%] sm:p-[24px_24px_30px_24px] ">
                  <div>
                    <div className='flex justify-between items-center'>
                      <div className='flex items-center gap-[13px]'>
                        <img src='/assets/icons/notification-bing.svg' alt="notification" />
                        <div>
                          <h1 className='font-bold text-[20px]'>Take Action!</h1>
                          <p className='text-[#9b9696]'>372 vehicle need attention</p>
                        </div>
                      </div>
                      <div className='flex items-center gap-[15px]'>
                        <IoCloseCircleOutline onClick={() => setOpen(false)} className='cursor-pointer text-[30px]' />
                      </div>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  )
}

export default MapView