import React from 'react';
import { FaUtensils } from 'react-icons/fa';

const RestaurantList = ({ restaurants = [], Darkmode }) => {
    return (
        <div className={`w-full ${Darkmode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} p-4`}>
            <h1 className={`font-bold text-xl mb-4 ${Darkmode ? 'text-white' : 'text-gray-900'}`}>Top Restaurants</h1>
            <div className={`flex flex-col h-[300px] overflow-y-auto ${Darkmode ? 'bg-gray-700' : 'bg-gray-100'} rounded-md`}>
                {restaurants.length > 0 ? (
                    restaurants.map((restaurant, index) => (
                        <div 
                            key={index} 
                            className={`flex flex-row justify-between p-4 gap-5 items-center border-b ${
                                Darkmode ? 'border-gray-600' : 'border-gray-200'
                            }`}
                        >
                            <div className='w-[20%]'>
                                <FaUtensils className={`w-full h-auto text-gray-500`} aria-label="Restaurant icon" />
                            </div>
                            <div className='w-[50%]'>
                                <p className={`font-semibold ${Darkmode ? 'text-white' : 'text-gray-900'}`}>
                                    {restaurant.name}
                                </p>
                                <p className={`text-sm ${Darkmode ? 'text-gray-400' : 'text-gray-600'}`}>
                                    {restaurant.address}
                                </p>
                            </div>
                            <div className='w-[20%] text-center'>
                                <p className={`font-semibold ${Darkmode ? 'text-white' : 'text-gray-900'}`}>
                                    {restaurant.rating}
                                </p>
                                <p className={`text-sm ${Darkmode ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {restaurant.reviews} reviews
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className={`text-center p-4 ${Darkmode ? 'text-gray-400' : 'text-gray-600'}`}>
                        No restaurants found.
                    </p>
                )}
            </div>
        </div>
    );
};

export default RestaurantList;
