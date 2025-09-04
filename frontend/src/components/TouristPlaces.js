import React from 'react';

const TouristPlaces = ({ places = [], Darkmode }) => (
  <div className={`w-full ${Darkmode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} p-4`}>
    <h1 className={`font-bold text-xl mb-4 ${Darkmode ? 'text-white' : 'text-gray-900'}`}>Top Tourist Places</h1>
    <div className={`flex flex-col h-[300px] overflow-y-auto ${Darkmode ? 'bg-gray-700' : 'bg-gray-100'} rounded-md`}>
      {places.length > 0 ? (
        places.map((place, idx) => (
          <div key={idx} className={`flex flex-row justify-between p-4 gap-5 items-center border-b ${Darkmode ? 'border-gray-600' : 'border-gray-200'}`}>
            <div className='w-[60%]'>
              <p className={`font-semibold ${Darkmode ? 'text-white' : 'text-gray-900'}`}>{place.name}</p>
              <p className={`text-sm ${Darkmode ? 'text-gray-400' : 'text-gray-600'}`}>{place.address}</p>
            </div>
            <div className='w-[20%] text-center'>
              <p className={`font-semibold ${Darkmode ? 'text-white' : 'text-gray-900'}`}>{place.rating}</p>
              <p className={`text-sm ${Darkmode ? 'text-gray-400' : 'text-gray-500'}`}>{place.reviews} reviews</p>
            </div>
          </div>
        ))
      ) : (
        <p className={`text-center p-4 ${Darkmode ? 'text-gray-400' : 'text-gray-600'}`}>No tourist places found.</p>
      )}
    </div>
  </div>
);

export default TouristPlaces;
