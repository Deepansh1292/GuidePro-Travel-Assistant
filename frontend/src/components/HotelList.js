import React from 'react';
import { IoIosStar } from "react-icons/io";


const HotelList = ({ hotels = [], Darkmode }) => (
    <div className={`w-full ${Darkmode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} p-4`}>
        <h1 className={`font-bold text-xl mb-4 ${Darkmode ? 'text-white' : 'text-gray-900'}`}>Top Hotels</h1>
        <div className={`flex flex-col h-[300px] overflow-y-auto ${Darkmode ? 'bg-gray-700' : 'bg-gray-100'} rounded-md`}>
            {hotels.length > 0 ? (
                hotels.map((hotel, idx) => (
                    <div key={idx} className={`flex flex-row justify-between p-4 gap-5 items-center border-b ${Darkmode ? 'border-gray-600' : 'border-gray-200'}`}>
                        <div className='w-[60%]'>
                            <p className={`font-semibold ${Darkmode ? 'text-white' : 'text-gray-900'}`}>{hotel.name}</p>
                            <p className={`text-sm ${Darkmode ? 'text-gray-400' : 'text-gray-600'}`}>{hotel.address}</p>
                        </div>
                        <div className='w-[20%] text-center'>
                            <p className={`font-semibold ${Darkmode ? 'text-white' : 'text-gray-900'}`}>{hotel.rating}</p>
                            <p className={`text-sm ${Darkmode ? 'text-gray-400' : 'text-gray-500'}`}>{hotel.reviews} reviews</p>
                        </div>
                    </div>
                ))
            ) : (
                <p className={`text-center p-4 ${Darkmode ? 'text-gray-400' : 'text-gray-600'}`}>No hotels found.</p>
            )}
        </div>
    </div>
);

export default HotelList;


